import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.register': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'quizzes.index': { paramsTuple?: []; params?: {} }
    'quizzes.store': { paramsTuple?: []; params?: {} }
    'quizzes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'quizzes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'quizzes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'quizzes.duplicate': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.store': { paramsTuple: [ParamValue]; params: {'quizId': ParamValue} }
    'questions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.reorder': { paramsTuple: [ParamValue]; params: {'quizId': ParamValue} }
    'answers.store': { paramsTuple: [ParamValue]; params: {'questionId': ParamValue} }
    'answers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'answers.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'uploads.image': { paramsTuple?: []; params?: {} }
    'games.create': { paramsTuple?: []; params?: {} }
    'games.start': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.next_question': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.end': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.show': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.join': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.submit_answer': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.leaderboard': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.results': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
  }
  GET: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'quizzes.index': { paramsTuple?: []; params?: {} }
    'quizzes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'games.show': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.leaderboard': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.results': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
  }
  HEAD: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'quizzes.index': { paramsTuple?: []; params?: {} }
    'quizzes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'games.show': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.leaderboard': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.results': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
  }
  POST: {
    'auth.register': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'quizzes.store': { paramsTuple?: []; params?: {} }
    'quizzes.duplicate': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.store': { paramsTuple: [ParamValue]; params: {'quizId': ParamValue} }
    'answers.store': { paramsTuple: [ParamValue]; params: {'questionId': ParamValue} }
    'uploads.image': { paramsTuple?: []; params?: {} }
    'games.create': { paramsTuple?: []; params?: {} }
    'games.start': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.next_question': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.end': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.join': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
    'games.submit_answer': { paramsTuple: [ParamValue]; params: {'pin': ParamValue} }
  }
  PUT: {
    'quizzes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.reorder': { paramsTuple: [ParamValue]; params: {'quizId': ParamValue} }
    'answers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'quizzes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'answers.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}