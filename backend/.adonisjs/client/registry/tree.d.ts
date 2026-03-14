/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    register: typeof routes['auth.register']
    login: typeof routes['auth.login']
    logout: typeof routes['auth.logout']
    me: typeof routes['auth.me']
  }
  quizzes: {
    index: typeof routes['quizzes.index']
    store: typeof routes['quizzes.store']
    show: typeof routes['quizzes.show']
    update: typeof routes['quizzes.update']
    destroy: typeof routes['quizzes.destroy']
    duplicate: typeof routes['quizzes.duplicate']
  }
  questions: {
    store: typeof routes['questions.store']
    update: typeof routes['questions.update']
    destroy: typeof routes['questions.destroy']
    reorder: typeof routes['questions.reorder']
  }
  answers: {
    store: typeof routes['answers.store']
    update: typeof routes['answers.update']
    destroy: typeof routes['answers.destroy']
  }
  uploads: {
    image: typeof routes['uploads.image']
  }
  games: {
    create: typeof routes['games.create']
    start: typeof routes['games.start']
    nextQuestion: typeof routes['games.next_question']
    end: typeof routes['games.end']
    show: typeof routes['games.show']
    join: typeof routes['games.join']
    submitAnswer: typeof routes['games.submit_answer']
    leaderboard: typeof routes['games.leaderboard']
    results: typeof routes['games.results']
  }
}
