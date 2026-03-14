/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractResponse } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'auth.register': {
    methods: ["POST"]
    pattern: '/api/auth/register'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').registerValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').registerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['register']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['register']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.login': {
    methods: ["POST"]
    pattern: '/api/auth/login'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').loginValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').loginValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.logout': {
    methods: ["POST"]
    pattern: '/api/auth/logout'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
    }
  }
  'auth.me': {
    methods: ["GET","HEAD"]
    pattern: '/api/auth/me'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['me']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['me']>>>
    }
  }
  'quizzes.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/quizzes'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['index']>>>
    }
  }
  'quizzes.store': {
    methods: ["POST"]
    pattern: '/api/quizzes'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/quiz').createQuizValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/quiz').createQuizValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'quizzes.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/quizzes/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['show']>>>
    }
  }
  'quizzes.update': {
    methods: ["PUT"]
    pattern: '/api/quizzes/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/quiz').updateQuizValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/quiz').updateQuizValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'quizzes.destroy': {
    methods: ["DELETE"]
    pattern: '/api/quizzes/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['destroy']>>>
    }
  }
  'quizzes.duplicate': {
    methods: ["POST"]
    pattern: '/api/quizzes/:id/duplicate'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['duplicate']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quizzes_controller').default['duplicate']>>>
    }
  }
  'questions.store': {
    methods: ["POST"]
    pattern: '/api/quizzes/:quizId/questions'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/question').createQuestionValidator)>>
      paramsTuple: [ParamValue]
      params: { quizId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/question').createQuestionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'questions.update': {
    methods: ["PUT"]
    pattern: '/api/questions/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/question').updateQuestionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/question').updateQuestionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'questions.destroy': {
    methods: ["DELETE"]
    pattern: '/api/questions/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['destroy']>>>
    }
  }
  'questions.reorder': {
    methods: ["PUT"]
    pattern: '/api/quizzes/:quizId/questions/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/question').reorderQuestionsValidator)>>
      paramsTuple: [ParamValue]
      params: { quizId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/question').reorderQuestionsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['reorder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/questions_controller').default['reorder']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'answers.store': {
    methods: ["POST"]
    pattern: '/api/questions/:questionId/answers'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/answer').createAnswerValidator)>>
      paramsTuple: [ParamValue]
      params: { questionId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/answer').createAnswerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/answers_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/answers_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'answers.update': {
    methods: ["PUT"]
    pattern: '/api/answers/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/answer').updateAnswerValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/answer').updateAnswerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/answers_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/answers_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'answers.destroy': {
    methods: ["DELETE"]
    pattern: '/api/answers/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/answers_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/answers_controller').default['destroy']>>>
    }
  }
  'uploads.image': {
    methods: ["POST"]
    pattern: '/api/upload/image'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/uploads_controller').default['image']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/uploads_controller').default['image']>>>
    }
  }
  'games.create': {
    methods: ["POST"]
    pattern: '/api/games/create'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/game').createGameValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/game').createGameValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['create']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'games.start': {
    methods: ["POST"]
    pattern: '/api/games/:pin/start'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['start']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['start']>>>
    }
  }
  'games.next_question': {
    methods: ["POST"]
    pattern: '/api/games/:pin/next-question'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['nextQuestion']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['nextQuestion']>>>
    }
  }
  'games.end': {
    methods: ["POST"]
    pattern: '/api/games/:pin/end'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['end']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['end']>>>
    }
  }
  'games.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/games/:pin'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['show']>>>
    }
  }
  'games.join': {
    methods: ["POST"]
    pattern: '/api/games/:pin/join'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/game').joinGameValidator)>>
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/game').joinGameValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['join']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['join']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'games.submit_answer': {
    methods: ["POST"]
    pattern: '/api/games/:pin/answer'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/game').submitAnswerValidator)>>
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/game').submitAnswerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['submitAnswer']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['submitAnswer']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'games.leaderboard': {
    methods: ["GET","HEAD"]
    pattern: '/api/games/:pin/leaderboard'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['leaderboard']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['leaderboard']>>>
    }
  }
  'games.results': {
    methods: ["GET","HEAD"]
    pattern: '/api/games/:pin/results'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { pin: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/games_controller').default['results']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/games_controller').default['results']>>>
    }
  }
}
