import { Server as SocketIOServer } from 'socket.io'
import { Server as HttpServer } from 'http'
import { SOCKET_EVENTS } from '@quizmaster/shared'

export class WebSocketService {
  private io: SocketIOServer | null = null

  /**
   * Initialize Socket.IO server
   */
  public initialize(httpServer: HttpServer) {
    this.io = new SocketIOServer(httpServer, {
      cors: {
        origin: '*', // Configure properly in production
        methods: ['GET', 'POST'],
      },
    })

    this.setupEventHandlers()
  }

  /**
   * Setup WebSocket event handlers
   */
  private setupEventHandlers() {
    if (!this.io) return

    this.io.on(SOCKET_EVENTS.CONNECT, (socket) => {
      console.log('Client connected:', socket.id)

      // Join game room
      socket.on('join-room', async (data: { gamePin: string; role: 'host' | 'player' }) => {
        const { gamePin, role } = data
        await socket.join(`game-${gamePin}`)
        console.log(`${role} joined game ${gamePin}`)
      })

      // Player joins game
      socket.on(SOCKET_EVENTS.PLAYER_JOIN, async (data: { gamePin: string; playerId: number; nickname: string }) => {
        const { gamePin, playerId, nickname } = data
        
        // Broadcast to all in game room
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.PLAYER_JOINED, {
          playerId,
          nickname,
          timestamp: Date.now(),
        })
      })

      // Player leaves game
      socket.on(SOCKET_EVENTS.PLAYER_LEAVE, async (data: { gamePin: string; playerId: number; nickname: string }) => {
        const { gamePin, playerId, nickname } = data
        
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.PLAYER_LEFT, {
          playerId,
          nickname,
          timestamp: Date.now(),
        })
      })

      // Host starts game
      socket.on(SOCKET_EVENTS.HOST_START_GAME, async (data: { gamePin: string }) => {
        const { gamePin } = data
        
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.GAME_STARTED, {
          timestamp: Date.now(),
        })
      })

      // Host shows next question
      socket.on(SOCKET_EVENTS.HOST_NEXT_QUESTION, async (data: { gamePin: string; questionIndex: number; question: any }) => {
        const { gamePin, questionIndex, question } = data
        
        // Send question to all players
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.QUESTION_SHOW, {
          questionIndex,
          question: {
            id: question.id,
            questionText: question.questionText,
            questionType: question.questionType,
            timeLimit: question.timeLimit,
            points: question.points,
            imageUrl: question.imageUrl,
            youtubeUrl: question.youtubeUrl,
            answers: question.answers.map((a: any) => ({
              id: a.id,
              answerText: a.answerText,
              color: a.color,
              orderPosition: a.orderPosition,
              // Don't send isCorrect to players!
            })),
          },
          timestamp: Date.now(),
        })

        // Start timer countdown
        this.startQuestionTimer(gamePin, question.timeLimit)
      })

      // Player submits answer
      socket.on(SOCKET_EVENTS.PLAYER_ANSWER, async (data: { gamePin: string; playerId: number; answerId?: number; textAnswer?: string; timeTaken: number }) => {
        const { gamePin, playerId, answerId, textAnswer, timeTaken } = data
        
        // Notify host that player answered
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.ANSWER_SUBMITTED, {
          playerId,
          answerId,
          textAnswer,
          timeTaken,
          timestamp: Date.now(),
        })
      })

      // Host ends game
      socket.on(SOCKET_EVENTS.HOST_END_GAME, async (data: { gamePin: string }) => {
        const { gamePin } = data
        
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.GAME_ENDED, {
          timestamp: Date.now(),
        })
      })

      // Disconnect
      socket.on(SOCKET_EVENTS.DISCONNECT, () => {
        console.log('Client disconnected:', socket.id)
      })
    })
  }

  /**
   * Start question timer
   */
  private startQuestionTimer(gamePin: string, timeLimit: number) {
    if (!this.io) return

    let secondsLeft = timeLimit

    const interval = setInterval(() => {
      if (secondsLeft > 0) {
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.QUESTION_TIMER, {
          secondsLeft,
        })
        secondsLeft--
      } else {
        clearInterval(interval)
        this.io!.to(`game-${gamePin}`).emit(SOCKET_EVENTS.QUESTION_END, {
          timestamp: Date.now(),
        })
      }
    }, 1000)
  }

  /**
   * Broadcast leaderboard update
   */
  public broadcastLeaderboard(gamePin: string, leaderboard: any[]) {
    if (!this.io) return

    this.io.to(`game-${gamePin}`).emit(SOCKET_EVENTS.LEADERBOARD_UPDATE, {
      leaderboard,
      timestamp: Date.now(),
    })
  }

  /**
   * Show question results
   */
  public showResults(gamePin: string, questionId: number, results: any) {
    if (!this.io) return

    this.io.to(`game-${gamePin}`).emit(SOCKET_EVENTS.RESULTS_SHOW, {
      questionId,
      results,
      timestamp: Date.now(),
    })
  }

  /**
   * Get Socket.IO instance
   */
  public getIO(): SocketIOServer | null {
    return this.io
  }
}

// Singleton instance
export const websocketService = new WebSocketService()
