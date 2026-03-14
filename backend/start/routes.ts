/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

const AuthController = () => import('#controllers/auth_controller')
const QuizzesController = () => import('#controllers/quizzes_controller')
const QuestionsController = () => import('#controllers/questions_controller')
const AnswersController = () => import('#controllers/answers_controller')
const UploadsController = () => import('#controllers/uploads_controller')
const GamesController = () => import('#controllers/games_controller')

router.get('/', () => {
  return { hello: 'QuizMaster API', version: '1.0.0' }
})

// API Routes
router
  .group(() => {
    // Authentication Routes (public)
    router
      .group(() => {
        router.post('/register', [AuthController, 'register'])
        router.post('/login', [AuthController, 'login'])
        router.post('/logout', [AuthController, 'logout']).use(middleware.auth())
        router.get('/me', [AuthController, 'me']).use(middleware.auth())
      })
      .prefix('/auth')

    // Protected Routes (require authentication)
    router
      .group(() => {
        // Quiz Routes
        router.get('/quizzes', [QuizzesController, 'index'])
        router.post('/quizzes', [QuizzesController, 'store'])
        router.get('/quizzes/:id', [QuizzesController, 'show'])
        router.put('/quizzes/:id', [QuizzesController, 'update'])
        router.delete('/quizzes/:id', [QuizzesController, 'destroy'])
        router.post('/quizzes/:id/duplicate', [QuizzesController, 'duplicate'])

        // Question Routes
        router.post('/quizzes/:quizId/questions', [QuestionsController, 'store'])
        router.put('/questions/:id', [QuestionsController, 'update'])
        router.delete('/questions/:id', [QuestionsController, 'destroy'])
        router.put('/quizzes/:quizId/questions/reorder', [QuestionsController, 'reorder'])

        // Answer Routes
        router.post('/questions/:questionId/answers', [AnswersController, 'store'])
        router.put('/answers/:id', [AnswersController, 'update'])
        router.delete('/answers/:id', [AnswersController, 'destroy'])

        // Upload Routes
        router.post('/upload/image', [UploadsController, 'image'])

        // Game Routes (authenticated - host only)
        router.post('/games/create', [GamesController, 'create'])
        router.post('/games/:pin/start', [GamesController, 'start'])
        router.post('/games/:pin/next-question', [GamesController, 'nextQuestion'])
        router.post('/games/:pin/end', [GamesController, 'end'])
      })
      .use(middleware.auth())

    // Game Routes (public - players)
    router.get('/games/:pin', [GamesController, 'show'])
    router.post('/games/:pin/join', [GamesController, 'join'])
    router.post('/games/:pin/answer', [GamesController, 'submitAnswer'])
    router.get('/games/:pin/leaderboard', [GamesController, 'leaderboard'])
    router.get('/games/:pin/results', [GamesController, 'results'])
  })
  .prefix('/api')
