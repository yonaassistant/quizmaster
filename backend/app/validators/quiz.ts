import vine from '@vinejs/vine'

/**
 * Validator for creating a quiz
 */
export const createQuizValidator = vine.compile(
  vine.object({
    title: vine.string().trim().minLength(1).maxLength(255),
    description: vine.string().trim().optional(),
    coverImage: vine.string().url().optional(),
    isPublic: vine.boolean().optional(),
  })
)

/**
 * Validator for updating a quiz
 */
export const updateQuizValidator = vine.compile(
  vine.object({
    title: vine.string().trim().minLength(1).maxLength(255).optional(),
    description: vine.string().trim().optional(),
    coverImage: vine.string().url().optional(),
    isPublic: vine.boolean().optional(),
  })
)
