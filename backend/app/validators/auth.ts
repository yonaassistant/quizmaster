import vine from '@vinejs/vine'

/**
 * Validator for user registration
 */
export const registerValidator = vine.compile(
  vine.object({
    email: vine.string().trim().email().normalizeEmail(),
    username: vine.string().trim().minLength(3).maxLength(50),
    password: vine.string().minLength(8).maxLength(255),
    fullName: vine.string().trim().optional(),
    role: vine.enum(['teacher', 'student']).optional(),
  })
)

/**
 * Validator for user login
 */
export const loginValidator = vine.compile(
  vine.object({
    email: vine.string().trim().email().normalizeEmail(),
    password: vine.string(),
  })
)
