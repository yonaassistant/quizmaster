/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.register': {
    methods: ["POST"],
    pattern: '/api/auth/register',
    tokens: [{"old":"/api/auth/register","type":0,"val":"api","end":""},{"old":"/api/auth/register","type":0,"val":"auth","end":""},{"old":"/api/auth/register","type":0,"val":"register","end":""}],
    types: placeholder as Registry['auth.register']['types'],
  },
  'auth.login': {
    methods: ["POST"],
    pattern: '/api/auth/login',
    tokens: [{"old":"/api/auth/login","type":0,"val":"api","end":""},{"old":"/api/auth/login","type":0,"val":"auth","end":""},{"old":"/api/auth/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/api/auth/logout',
    tokens: [{"old":"/api/auth/logout","type":0,"val":"api","end":""},{"old":"/api/auth/logout","type":0,"val":"auth","end":""},{"old":"/api/auth/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.logout']['types'],
  },
  'auth.me': {
    methods: ["GET","HEAD"],
    pattern: '/api/auth/me',
    tokens: [{"old":"/api/auth/me","type":0,"val":"api","end":""},{"old":"/api/auth/me","type":0,"val":"auth","end":""},{"old":"/api/auth/me","type":0,"val":"me","end":""}],
    types: placeholder as Registry['auth.me']['types'],
  },
  'quizzes.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/quizzes',
    tokens: [{"old":"/api/quizzes","type":0,"val":"api","end":""},{"old":"/api/quizzes","type":0,"val":"quizzes","end":""}],
    types: placeholder as Registry['quizzes.index']['types'],
  },
  'quizzes.store': {
    methods: ["POST"],
    pattern: '/api/quizzes',
    tokens: [{"old":"/api/quizzes","type":0,"val":"api","end":""},{"old":"/api/quizzes","type":0,"val":"quizzes","end":""}],
    types: placeholder as Registry['quizzes.store']['types'],
  },
  'quizzes.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/quizzes/:id',
    tokens: [{"old":"/api/quizzes/:id","type":0,"val":"api","end":""},{"old":"/api/quizzes/:id","type":0,"val":"quizzes","end":""},{"old":"/api/quizzes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['quizzes.show']['types'],
  },
  'quizzes.update': {
    methods: ["PUT"],
    pattern: '/api/quizzes/:id',
    tokens: [{"old":"/api/quizzes/:id","type":0,"val":"api","end":""},{"old":"/api/quizzes/:id","type":0,"val":"quizzes","end":""},{"old":"/api/quizzes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['quizzes.update']['types'],
  },
  'quizzes.destroy': {
    methods: ["DELETE"],
    pattern: '/api/quizzes/:id',
    tokens: [{"old":"/api/quizzes/:id","type":0,"val":"api","end":""},{"old":"/api/quizzes/:id","type":0,"val":"quizzes","end":""},{"old":"/api/quizzes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['quizzes.destroy']['types'],
  },
  'quizzes.duplicate': {
    methods: ["POST"],
    pattern: '/api/quizzes/:id/duplicate',
    tokens: [{"old":"/api/quizzes/:id/duplicate","type":0,"val":"api","end":""},{"old":"/api/quizzes/:id/duplicate","type":0,"val":"quizzes","end":""},{"old":"/api/quizzes/:id/duplicate","type":1,"val":"id","end":""},{"old":"/api/quizzes/:id/duplicate","type":0,"val":"duplicate","end":""}],
    types: placeholder as Registry['quizzes.duplicate']['types'],
  },
  'questions.store': {
    methods: ["POST"],
    pattern: '/api/quizzes/:quizId/questions',
    tokens: [{"old":"/api/quizzes/:quizId/questions","type":0,"val":"api","end":""},{"old":"/api/quizzes/:quizId/questions","type":0,"val":"quizzes","end":""},{"old":"/api/quizzes/:quizId/questions","type":1,"val":"quizId","end":""},{"old":"/api/quizzes/:quizId/questions","type":0,"val":"questions","end":""}],
    types: placeholder as Registry['questions.store']['types'],
  },
  'questions.update': {
    methods: ["PUT"],
    pattern: '/api/questions/:id',
    tokens: [{"old":"/api/questions/:id","type":0,"val":"api","end":""},{"old":"/api/questions/:id","type":0,"val":"questions","end":""},{"old":"/api/questions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['questions.update']['types'],
  },
  'questions.destroy': {
    methods: ["DELETE"],
    pattern: '/api/questions/:id',
    tokens: [{"old":"/api/questions/:id","type":0,"val":"api","end":""},{"old":"/api/questions/:id","type":0,"val":"questions","end":""},{"old":"/api/questions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['questions.destroy']['types'],
  },
  'questions.reorder': {
    methods: ["PUT"],
    pattern: '/api/quizzes/:quizId/questions/reorder',
    tokens: [{"old":"/api/quizzes/:quizId/questions/reorder","type":0,"val":"api","end":""},{"old":"/api/quizzes/:quizId/questions/reorder","type":0,"val":"quizzes","end":""},{"old":"/api/quizzes/:quizId/questions/reorder","type":1,"val":"quizId","end":""},{"old":"/api/quizzes/:quizId/questions/reorder","type":0,"val":"questions","end":""},{"old":"/api/quizzes/:quizId/questions/reorder","type":0,"val":"reorder","end":""}],
    types: placeholder as Registry['questions.reorder']['types'],
  },
  'answers.store': {
    methods: ["POST"],
    pattern: '/api/questions/:questionId/answers',
    tokens: [{"old":"/api/questions/:questionId/answers","type":0,"val":"api","end":""},{"old":"/api/questions/:questionId/answers","type":0,"val":"questions","end":""},{"old":"/api/questions/:questionId/answers","type":1,"val":"questionId","end":""},{"old":"/api/questions/:questionId/answers","type":0,"val":"answers","end":""}],
    types: placeholder as Registry['answers.store']['types'],
  },
  'answers.update': {
    methods: ["PUT"],
    pattern: '/api/answers/:id',
    tokens: [{"old":"/api/answers/:id","type":0,"val":"api","end":""},{"old":"/api/answers/:id","type":0,"val":"answers","end":""},{"old":"/api/answers/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['answers.update']['types'],
  },
  'answers.destroy': {
    methods: ["DELETE"],
    pattern: '/api/answers/:id',
    tokens: [{"old":"/api/answers/:id","type":0,"val":"api","end":""},{"old":"/api/answers/:id","type":0,"val":"answers","end":""},{"old":"/api/answers/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['answers.destroy']['types'],
  },
  'uploads.image': {
    methods: ["POST"],
    pattern: '/api/upload/image',
    tokens: [{"old":"/api/upload/image","type":0,"val":"api","end":""},{"old":"/api/upload/image","type":0,"val":"upload","end":""},{"old":"/api/upload/image","type":0,"val":"image","end":""}],
    types: placeholder as Registry['uploads.image']['types'],
  },
  'games.create': {
    methods: ["POST"],
    pattern: '/api/games/create',
    tokens: [{"old":"/api/games/create","type":0,"val":"api","end":""},{"old":"/api/games/create","type":0,"val":"games","end":""},{"old":"/api/games/create","type":0,"val":"create","end":""}],
    types: placeholder as Registry['games.create']['types'],
  },
  'games.start': {
    methods: ["POST"],
    pattern: '/api/games/:pin/start',
    tokens: [{"old":"/api/games/:pin/start","type":0,"val":"api","end":""},{"old":"/api/games/:pin/start","type":0,"val":"games","end":""},{"old":"/api/games/:pin/start","type":1,"val":"pin","end":""},{"old":"/api/games/:pin/start","type":0,"val":"start","end":""}],
    types: placeholder as Registry['games.start']['types'],
  },
  'games.next_question': {
    methods: ["POST"],
    pattern: '/api/games/:pin/next-question',
    tokens: [{"old":"/api/games/:pin/next-question","type":0,"val":"api","end":""},{"old":"/api/games/:pin/next-question","type":0,"val":"games","end":""},{"old":"/api/games/:pin/next-question","type":1,"val":"pin","end":""},{"old":"/api/games/:pin/next-question","type":0,"val":"next-question","end":""}],
    types: placeholder as Registry['games.next_question']['types'],
  },
  'games.end': {
    methods: ["POST"],
    pattern: '/api/games/:pin/end',
    tokens: [{"old":"/api/games/:pin/end","type":0,"val":"api","end":""},{"old":"/api/games/:pin/end","type":0,"val":"games","end":""},{"old":"/api/games/:pin/end","type":1,"val":"pin","end":""},{"old":"/api/games/:pin/end","type":0,"val":"end","end":""}],
    types: placeholder as Registry['games.end']['types'],
  },
  'games.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/games/:pin',
    tokens: [{"old":"/api/games/:pin","type":0,"val":"api","end":""},{"old":"/api/games/:pin","type":0,"val":"games","end":""},{"old":"/api/games/:pin","type":1,"val":"pin","end":""}],
    types: placeholder as Registry['games.show']['types'],
  },
  'games.join': {
    methods: ["POST"],
    pattern: '/api/games/:pin/join',
    tokens: [{"old":"/api/games/:pin/join","type":0,"val":"api","end":""},{"old":"/api/games/:pin/join","type":0,"val":"games","end":""},{"old":"/api/games/:pin/join","type":1,"val":"pin","end":""},{"old":"/api/games/:pin/join","type":0,"val":"join","end":""}],
    types: placeholder as Registry['games.join']['types'],
  },
  'games.submit_answer': {
    methods: ["POST"],
    pattern: '/api/games/:pin/answer',
    tokens: [{"old":"/api/games/:pin/answer","type":0,"val":"api","end":""},{"old":"/api/games/:pin/answer","type":0,"val":"games","end":""},{"old":"/api/games/:pin/answer","type":1,"val":"pin","end":""},{"old":"/api/games/:pin/answer","type":0,"val":"answer","end":""}],
    types: placeholder as Registry['games.submit_answer']['types'],
  },
  'games.leaderboard': {
    methods: ["GET","HEAD"],
    pattern: '/api/games/:pin/leaderboard',
    tokens: [{"old":"/api/games/:pin/leaderboard","type":0,"val":"api","end":""},{"old":"/api/games/:pin/leaderboard","type":0,"val":"games","end":""},{"old":"/api/games/:pin/leaderboard","type":1,"val":"pin","end":""},{"old":"/api/games/:pin/leaderboard","type":0,"val":"leaderboard","end":""}],
    types: placeholder as Registry['games.leaderboard']['types'],
  },
  'games.results': {
    methods: ["GET","HEAD"],
    pattern: '/api/games/:pin/results',
    tokens: [{"old":"/api/games/:pin/results","type":0,"val":"api","end":""},{"old":"/api/games/:pin/results","type":0,"val":"games","end":""},{"old":"/api/games/:pin/results","type":1,"val":"pin","end":""},{"old":"/api/games/:pin/results","type":0,"val":"results","end":""}],
    types: placeholder as Registry['games.results']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
