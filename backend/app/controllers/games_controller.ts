import GameSession from '#models/game_session'
import GamePlayer from '#models/game_player'
import PlayerAnswer from '#models/player_answer'
import Quiz from '#models/quiz'
import { createGameValidator, joinGameValidator, submitAnswerValidator } from '#validators/game'
import { calculatePoints } from '@quizmaster/shared'
import { DateTime } from 'luxon'
import type { HttpContext } from '@adonisjs/core/http'

export default class GamesController {
  /**
   * Generate unique 6-digit PIN
   */
  private async generatePin(): Promise<string> {
    let pin: string
    let exists: boolean

    do {
      pin = Math.floor(100000 + Math.random() * 900000).toString()
      const game = await GameSession.findBy('game_pin', pin)
      exists = !!game
    } while (exists)

    return pin
  }

  /**
   * Create a new game session
   */
  async create({ auth, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(createGameValidator)

    // Verify quiz ownership
    const quiz = await Quiz.query()
      .where('id', payload.quizId)
      .where('user_id', user.id)
      .firstOrFail()

    const pin = await this.generatePin()

    const game = await GameSession.create({
      quizId: quiz.id,
      hostId: user.id,
      gamePin: pin,
      gameMode: payload.gameMode || 'classic',
      showQuestionsOnDevices: payload.showQuestionsOnDevices || false,
      timerEnabled: payload.timerEnabled !== false,
      teamModeEnabled: payload.teamModeEnabled || false,
      playersPerTeam: payload.playersPerTeam || 2,
      status: 'waiting',
      currentQuestionIndex: 0,
    })

    return response.created({
      data: {
        id: game.id,
        quizId: game.quizId,
        gamePin: game.gamePin,
        gameMode: game.gameMode,
        status: game.status,
        showQuestionsOnDevices: game.showQuestionsOnDevices,
        timerEnabled: game.timerEnabled,
        teamModeEnabled: game.teamModeEnabled,
        playersPerTeam: game.playersPerTeam,
        createdAt: game.createdAt.toISO(),
      }
    })
  }

  /**
   * Get game by PIN
   */
  async show({ params, response }: HttpContext) {
    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .preload('quiz', (query) => {
        query.preload('questions', (qQuery) => {
          qQuery.orderBy('order_position', 'asc')
            .preload('answers', (aQuery) => {
              aQuery.orderBy('order_position', 'asc')
            })
        })
      })
      .preload('players')
      .firstOrFail()

    return response.ok({
      data: {
        id: game.id,
        quizId: game.quizId,
        gamePin: game.gamePin,
        gameMode: game.gameMode,
        status: game.status,
        currentQuestionIndex: game.currentQuestionIndex,
        showQuestionsOnDevices: game.showQuestionsOnDevices,
        timerEnabled: game.timerEnabled,
        teamModeEnabled: game.teamModeEnabled,
        playersPerTeam: game.playersPerTeam,
        playerCount: game.players.length,
        quiz: {
          id: game.quiz.id,
          title: game.quiz.title,
          questionCount: game.quiz.questions.length,
        },
        createdAt: game.createdAt.toISO(),
      }
    })
  }

  /**
   * Join a game as a player
   */
  async join({ params, request, response }: HttpContext) {
    const { nickname } = await request.validateUsing(joinGameValidator)

    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .where('status', 'waiting')
      .firstOrFail()

    // Check if nickname already exists in this game
    const existingPlayer = await GamePlayer.query()
      .where('game_session_id', game.id)
      .where('nickname', nickname)
      .first()

    if (existingPlayer) {
      return response.badRequest({
        message: 'Nickname already taken in this game'
      })
    }

    const player = await game.related('players').create({
      nickname,
      score: 0,
    })

    return response.created({
      data: {
        id: player.id,
        gameSessionId: player.gameSessionId,
        nickname: player.nickname,
        score: player.score,
        joinedAt: player.joinedAt.toISO(),
      }
    })
  }

  /**
   * Start the game (host only)
   */
  async start({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .where('host_id', user.id)
      .where('status', 'waiting')
      .firstOrFail()

    game.status = 'active'
    game.startedAt = DateTime.now()
    await game.save()

    return response.ok({
      message: 'Game started',
      data: {
        id: game.id,
        gamePin: game.gamePin,
        status: game.status,
        startedAt: game.startedAt.toISO(),
      }
    })
  }

  /**
   * Move to next question (host only)
   */
  async nextQuestion({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .where('host_id', user.id)
      .where('status', 'active')
      .preload('quiz', (query) => {
        query.preload('questions')
      })
      .firstOrFail()

    if (game.currentQuestionIndex < game.quiz.questions.length - 1) {
      game.currentQuestionIndex += 1
      await game.save()

      return response.ok({
        data: {
          currentQuestionIndex: game.currentQuestionIndex,
          totalQuestions: game.quiz.questions.length,
        }
      })
    } else {
      return response.badRequest({
        message: 'No more questions'
      })
    }
  }

  /**
   * End the game (host only)
   */
  async end({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .where('host_id', user.id)
      .whereIn('status', ['waiting', 'active'])
      .firstOrFail()

    game.status = 'finished'
    game.endedAt = DateTime.now()
    await game.save()

    return response.ok({
      message: 'Game ended',
      data: {
        id: game.id,
        gamePin: game.gamePin,
        status: game.status,
        endedAt: game.endedAt.toISO(),
      }
    })
  }

  /**
   * Submit an answer
   */
  async submitAnswer({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(submitAnswerValidator)

    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .where('status', 'active')
      .preload('quiz', (query) => {
        query.preload('questions', (qQuery) => {
          qQuery.preload('answers')
        })
      })
      .firstOrFail()

    const player = await GamePlayer.query()
      .where('id', payload.playerId)
      .where('game_session_id', game.id)
      .firstOrFail()

    // Get current question
    const question = game.quiz.questions[game.currentQuestionIndex]

    if (!question || question.id !== payload.questionId) {
      return response.badRequest({
        message: 'Invalid question'
      })
    }

    // Check if already answered
    const existingAnswer = await PlayerAnswer.query()
      .where('game_player_id', player.id)
      .where('question_id', question.id)
      .first()

    if (existingAnswer) {
      return response.badRequest({
        message: 'Already answered this question'
      })
    }

    let isCorrect = false
    let pointsEarned = 0

    // Validate answer based on question type
    if (question.questionType === 'type_answer') {
      // Text answer validation
      const correctAnswer = question.correctTextAnswer || ''
      const userAnswer = payload.textAnswer || ''

      if (question.caseSensitive) {
        isCorrect = userAnswer === correctAnswer
      } else {
        isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase()
      }
    } else {
      // Multiple choice / true-false
      const selectedAnswer = question.answers.find(a => a.id === payload.answerId)
      if (selectedAnswer) {
        isCorrect = selectedAnswer.isCorrect
      }
    }

    // Calculate points
    if (isCorrect) {
      pointsEarned = calculatePoints(
        payload.timeTaken,
        question.timeLimit,
        question.points
      )
    }

    // Save answer
    const playerAnswer = await PlayerAnswer.create({
      gamePlayerId: player.id,
      questionId: question.id,
      answerId: payload.answerId,
      textAnswer: payload.textAnswer,
      timeTaken: payload.timeTaken,
      pointsEarned,
    })

    // Update player score
    player.score += pointsEarned
    await player.save()

    return response.created({
      data: {
        id: playerAnswer.id,
        isCorrect,
        pointsEarned,
        totalScore: player.score,
        timeTaken: playerAnswer.timeTaken,
      }
    })
  }

  /**
   * Get leaderboard
   */
  async leaderboard({ params, response }: HttpContext) {
    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .firstOrFail()

    const players = await GamePlayer.query()
      .where('game_session_id', game.id)
      .orderBy('score', 'desc')

    const leaderboard = players.map((player, index) => ({
      rank: index + 1,
      playerId: player.id,
      nickname: player.nickname,
      score: player.score,
    }))

    return response.ok({
      data: {
        entries: leaderboard,
        totalPlayers: players.length,
        currentQuestionIndex: game.currentQuestionIndex,
      }
    })
  }

  /**
   * Get game results
   */
  async results({ params, response }: HttpContext) {
    const game = await GameSession.query()
      .where('game_pin', params.pin)
      .where('status', 'finished')
      .preload('quiz', (query) => {
        query.preload('questions')
      })
      .preload('players', (query) => {
        query.orderBy('score', 'desc')
      })
      .firstOrFail()

    const leaderboard = game.players.map((player, index) => ({
      rank: index + 1,
      playerId: player.id,
      nickname: player.nickname,
      score: player.score,
    }))

    const duration = game.endedAt && game.startedAt 
      ? Math.floor((game.endedAt.toMillis() - game.startedAt.toMillis()) / 1000)
      : 0

    return response.ok({
      data: {
        gamePin: game.gamePin,
        quizTitle: game.quiz.title,
        totalQuestions: game.quiz.questions.length,
        totalPlayers: game.players.length,
        leaderboard,
        startedAt: game.startedAt?.toISO(),
        endedAt: game.endedAt?.toISO(),
        duration,
      }
    })
  }
}
