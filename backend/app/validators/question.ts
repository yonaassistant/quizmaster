import vine from '@vinejs/vine'

/**
 * Validator for creating a question
 */
export const createQuestionValidator = vine.compile(
  vine.object({
    questionText: vine.string().trim().minLength(1).maxLength(500),
    questionType: vine.enum(['multiple_choice', 'true_false', 'type_answer', 'poll', 'slide', 'puzzle', 'word_cloud', 'open_ended']),
    timeLimit: vine.number().min(5).max(240).optional(),
    points: vine.number().min(0).max(2000).optional(),
    imageUrl: vine.string().url().optional(),
    youtubeUrl: vine.string().url().optional(),
    allowMultipleCorrect: vine.boolean().optional(),
    caseSensitive: vine.boolean().optional(),
    correctTextAnswer: vine.string().optional(),
    imageReveal: vine.boolean().optional(),
    orderPosition: vine.number().min(0),
  })
)

/**
 * Validator for updating a question
 */
export const updateQuestionValidator = vine.compile(
  vine.object({
    questionText: vine.string().trim().minLength(1).maxLength(500).optional(),
    questionType: vine.enum(['multiple_choice', 'true_false', 'type_answer', 'poll', 'slide', 'puzzle', 'word_cloud', 'open_ended']).optional(),
    timeLimit: vine.number().min(5).max(240).optional(),
    points: vine.number().min(0).max(2000).optional(),
    imageUrl: vine.string().url().optional(),
    youtubeUrl: vine.string().url().optional(),
    allowMultipleCorrect: vine.boolean().optional(),
    caseSensitive: vine.boolean().optional(),
    correctTextAnswer: vine.string().optional(),
    imageReveal: vine.boolean().optional(),
    orderPosition: vine.number().min(0).optional(),
  })
)

/**
 * Validator for reordering questions
 */
export const reorderQuestionsValidator = vine.compile(
  vine.object({
    questionIds: vine.array(vine.number()),
  })
)
