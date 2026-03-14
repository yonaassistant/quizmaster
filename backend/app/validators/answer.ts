import vine from '@vinejs/vine'

/**
 * Validator for creating an answer
 */
export const createAnswerValidator = vine.compile(
  vine.object({
    answerText: vine.string().trim().minLength(1).maxLength(200),
    isCorrect: vine.boolean(),
    color: vine.enum(['red', 'blue', 'yellow', 'green']).optional(),
    orderPosition: vine.number().min(0),
  })
)

/**
 * Validator for updating an answer
 */
export const updateAnswerValidator = vine.compile(
  vine.object({
    answerText: vine.string().trim().minLength(1).maxLength(200).optional(),
    isCorrect: vine.boolean().optional(),
    color: vine.enum(['red', 'blue', 'yellow', 'green']).optional(),
    orderPosition: vine.number().min(0).optional(),
  })
)
