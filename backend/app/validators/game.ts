import vine from '@vinejs/vine'

/**
 * Validator for creating a game
 */
export const createGameValidator = vine.compile(
  vine.object({
    quizId: vine.number(),
    gameMode: vine.enum(['classic', 'team', 'challenge']).optional(),
    showQuestionsOnDevices: vine.boolean().optional(),
    timerEnabled: vine.boolean().optional(),
    teamModeEnabled: vine.boolean().optional(),
    playersPerTeam: vine.number().min(2).max(4).optional(),
  })
)

/**
 * Validator for joining a game
 */
export const joinGameValidator = vine.compile(
  vine.object({
    nickname: vine.string().trim().minLength(1).maxLength(50),
  })
)

/**
 * Validator for submitting an answer
 */
export const submitAnswerValidator = vine.compile(
  vine.object({
    playerId: vine.number(),
    questionId: vine.number(),
    answerId: vine.number().optional(),
    textAnswer: vine.string().optional(),
    timeTaken: vine.number().min(0), // milliseconds
  })
)
