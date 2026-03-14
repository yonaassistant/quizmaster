import Quiz from '#models/quiz'
import { createQuizValidator, updateQuizValidator } from '#validators/quiz'
import type { HttpContext } from '@adonisjs/core/http'

export default class QuizzesController {
  /**
   * List all quizzes for the authenticated user
   */
  async index({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    
    const quizzes = await Quiz.query()
      .where('user_id', user.id)
      .orderBy('created_at', 'desc')
      .preload('questions')

    return response.ok({
      data: quizzes.map(quiz => ({
        id: quiz.id,
        userId: quiz.userId,
        title: quiz.title,
        description: quiz.description,
        coverImage: quiz.coverImage,
        isPublic: quiz.isPublic,
        questionCount: quiz.questions.length,
        createdAt: quiz.createdAt.toISO(),
        updatedAt: quiz.updatedAt.toISO(),
      }))
    })
  }

  /**
   * Get a single quiz with questions and answers
   */
  async show({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()
    
    const quiz = await Quiz.query()
      .where('id', params.id)
      .where('user_id', user.id)
      .preload('questions', (query) => {
        query.orderBy('order_position', 'asc')
          .preload('answers', (answerQuery) => {
            answerQuery.orderBy('order_position', 'asc')
          })
      })
      .firstOrFail()

    return response.ok({
      data: {
        id: quiz.id,
        userId: quiz.userId,
        title: quiz.title,
        description: quiz.description,
        coverImage: quiz.coverImage,
        isPublic: quiz.isPublic,
        createdAt: quiz.createdAt.toISO(),
        updatedAt: quiz.updatedAt.toISO(),
        questions: quiz.questions.map(q => ({
          id: q.id,
          quizId: q.quizId,
          questionText: q.questionText,
          questionType: q.questionType,
          timeLimit: q.timeLimit,
          points: q.points,
          imageUrl: q.imageUrl,
          youtubeUrl: q.youtubeUrl,
          allowMultipleCorrect: q.allowMultipleCorrect,
          caseSensitive: q.caseSensitive,
          correctTextAnswer: q.correctTextAnswer,
          imageReveal: q.imageReveal,
          orderPosition: q.orderPosition,
          answers: q.answers.map(a => ({
            id: a.id,
            questionId: a.questionId,
            answerText: a.answerText,
            isCorrect: a.isCorrect,
            color: a.color,
            orderPosition: a.orderPosition,
          })),
        })),
      }
    })
  }

  /**
   * Create a new quiz
   */
  async store({ auth, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(createQuizValidator)

    const quiz = await Quiz.create({
      userId: user.id,
      ...payload,
    })

    return response.created({
      data: {
        id: quiz.id,
        userId: quiz.userId,
        title: quiz.title,
        description: quiz.description,
        coverImage: quiz.coverImage,
        isPublic: quiz.isPublic,
        createdAt: quiz.createdAt.toISO(),
        updatedAt: quiz.updatedAt.toISO(),
      }
    })
  }

  /**
   * Update an existing quiz
   */
  async update({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(updateQuizValidator)

    const quiz = await Quiz.query()
      .where('id', params.id)
      .where('user_id', user.id)
      .firstOrFail()

    quiz.merge(payload)
    await quiz.save()

    return response.ok({
      data: {
        id: quiz.id,
        userId: quiz.userId,
        title: quiz.title,
        description: quiz.description,
        coverImage: quiz.coverImage,
        isPublic: quiz.isPublic,
        createdAt: quiz.createdAt.toISO(),
        updatedAt: quiz.updatedAt.toISO(),
      }
    })
  }

  /**
   * Delete a quiz
   */
  async destroy({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const quiz = await Quiz.query()
      .where('id', params.id)
      .where('user_id', user.id)
      .firstOrFail()

    await quiz.delete()

    return response.ok({
      message: 'Quiz deleted successfully'
    })
  }

  /**
   * Duplicate an existing quiz
   */
  async duplicate({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const originalQuiz = await Quiz.query()
      .where('id', params.id)
      .where('user_id', user.id)
      .preload('questions', (query) => {
        query.orderBy('order_position', 'asc')
          .preload('answers', (answerQuery) => {
            answerQuery.orderBy('order_position', 'asc')
          })
      })
      .firstOrFail()

    // Create new quiz
    const newQuiz = await Quiz.create({
      userId: user.id,
      title: `${originalQuiz.title} (Copy)`,
      description: originalQuiz.description,
      coverImage: originalQuiz.coverImage,
      isPublic: false,
    })

    // Duplicate questions and answers
    for (const question of originalQuiz.questions) {
      const newQuestion = await newQuiz.related('questions').create({
        questionText: question.questionText,
        questionType: question.questionType,
        timeLimit: question.timeLimit,
        points: question.points,
        imageUrl: question.imageUrl,
        youtubeUrl: question.youtubeUrl,
        allowMultipleCorrect: question.allowMultipleCorrect,
        caseSensitive: question.caseSensitive,
        correctTextAnswer: question.correctTextAnswer,
        imageReveal: question.imageReveal,
        orderPosition: question.orderPosition,
      })

      for (const answer of question.answers) {
        await newQuestion.related('answers').create({
          answerText: answer.answerText,
          isCorrect: answer.isCorrect,
          color: answer.color,
          orderPosition: answer.orderPosition,
        })
      }
    }

    await newQuiz.load('questions')

    return response.created({
      data: {
        id: newQuiz.id,
        userId: newQuiz.userId,
        title: newQuiz.title,
        description: newQuiz.description,
        coverImage: newQuiz.coverImage,
        isPublic: newQuiz.isPublic,
        questionCount: newQuiz.questions.length,
        createdAt: newQuiz.createdAt.toISO(),
        updatedAt: newQuiz.updatedAt.toISO(),
      }
    })
  }
}
