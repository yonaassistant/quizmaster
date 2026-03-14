import User from '#models/user'
import { loginValidator, registerValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  /**
   * Register a new user
   */
  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)
    
    const user = await User.create(payload)
    const token = await User.accessTokens.create(user)

    return response.created({
      type: 'bearer',
      token: token.value!.release(),
      user: {
        id: user.id,
        email: user.email,
        username: payload.username,
        fullName: user.fullName,
        role: payload.role || 'student',
      },
    })
  }

  /**
   * Login existing user
   */
  async login({ request, response }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)

    const user = await User.verifyCredentials(email, password)
    const token = await User.accessTokens.create(user)

    return response.ok({
      type: 'bearer',
      token: token.value!.release(),
      user: {
        id: user.id,
        email: user.email,
        username: user.email.split('@')[0], // Extract from email if username doesn't exist
        fullName: user.fullName,
        role: 'student', // Default - we'll need to add role column to users table
      },
    })
  }

  /**
   * Logout current user
   */
  async logout({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const token = auth.user?.currentAccessToken

    if (token) {
      await User.accessTokens.delete(user, token.identifier)
    }

    return response.ok({ message: 'Logged out successfully' })
  }

  /**
   * Get current authenticated user
   */
  async me({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()

    return response.ok({
      user: {
        id: user.id,
        email: user.email,
        username: user.email.split('@')[0],
        fullName: user.fullName,
        role: 'student',
      },
    })
  }
}
