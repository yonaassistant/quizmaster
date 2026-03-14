import Answer from '#models/answer'
import Question from '#models/question'
import { createAnswerValidator, updateAnswerValidator } from '#validators/answer'
import type { HttpContext } from '@adonisjs/core/http'

export default class AnswersController {
  /**
   * Add an answer to a question
   */
  async store({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(createAnswerValidator)

    // Verify question ownership through quiz
    const question = await Question.query()
      .where('id', params.questionId)
      .preload('quiz')
      .firstOrFail()

    if (question.quiz.userId !== user.id) {
      return response.forbidden({ message: 'Unauthorized' })
    }

    const answer = await question.related('answers').create(payload)

    return response.created({
      data: {
        id: answer.id,
        questionId: answer.questionId,
        answerText: answer.answerText,
        isCorrect: answer.isCorrect,
        color: answer.color,
        orderPosition: answer.orderPosition,
        createdAt: answer.createdAt.toISO(),
      }
    })
  }

  /**
   * Update an answer
   */
  async update({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(updateAnswerValidator)

    const answer = await Answer.query()
      .where('id', params.id)
      .preload('question', (query) => {
        query.preload('quiz')
      })
      .firstOrFail()

    // Verify ownership
    if (answer.question.quiz.userId !== user.id) {
      return response.forbidden({ message: 'Unauthorized' })
    }

    answer.merge(payload)
    await answer.save()

    return response.ok({
      data: {
        id: answer.id,
        questionId: answer.questionId,
        answerText: answer.answerText,
        isCorrect: answer.isCorrect,
        color: answer.color,
        orderPosition: answer.orderPosition,
        createdAt: answer.createdAt.toISO(),
      }
    })
  }

  /**
   * Delete an answer
   */
  async destroy({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const answer = await Answer.query()
      .where('id', params.id)
      .preload('question', (query) => {
        query.preload('quiz')
      })
      .firstOrFail()

    // Verify ownership
    if (answer.question.quiz.userId !== user.id) {
      return response.forbidden({ message: 'Unauthorized' })
    }

    await answer.delete()

    return response.ok({
      message: 'Answer deleted successfully'
    })
  }
}
