import Question from '#models/question'
import Quiz from '#models/quiz'
import { createQuestionValidator, updateQuestionValidator, reorderQuestionsValidator } from '#validators/question'
import type { HttpContext } from '@adonisjs/core/http'

export default class QuestionsController {
  /**
   * Add a question to a quiz
   */
  async store({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(createQuestionValidator)

    // Verify quiz ownership
    const quiz = await Quiz.query()
      .where('id', params.quizId)
      .where('user_id', user.id)
      .firstOrFail()

    const question = await quiz.related('questions').create(payload)

    return response.created({
      data: {
        id: question.id,
        quizId: question.quizId,
        questionText: question.questionText,
        questionType: question.questionType,
        timeLimit: question.timeLimit,
        points: question.points,
        imageUrl: question.imageUrl,
        youtubeUrl: question.youtubeUrl,
        allowMultipleCorrect: question.allowMultipleCorrect,
        caseSensitive: question.caseSensitive,
        correctTextAnswer: question.correctTextAnswer,
        imageReveal: question.imageReveal,
        orderPosition: question.orderPosition,
        createdAt: question.createdAt.toISO(),
        updatedAt: question.updatedAt.toISO(),
      }
    })
  }

  /**
   * Update a question
   */
  async update({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(updateQuestionValidator)

    const question = await Question.query()
      .where('id', params.id)
      .preload('quiz')
      .firstOrFail()

    // Verify quiz ownership
    if (question.quiz.userId !== user.id) {
      return response.forbidden({ message: 'Unauthorized' })
    }

    question.merge(payload)
    await question.save()

    return response.ok({
      data: {
        id: question.id,
        quizId: question.quizId,
        questionText: question.questionText,
        questionType: question.questionType,
        timeLimit: question.timeLimit,
        points: question.points,
        imageUrl: question.imageUrl,
        youtubeUrl: question.youtubeUrl,
        allowMultipleCorrect: question.allowMultipleCorrect,
        caseSensitive: question.caseSensitive,
        correctTextAnswer: question.correctTextAnswer,
        imageReveal: question.imageReveal,
        orderPosition: question.orderPosition,
        createdAt: question.createdAt.toISO(),
        updatedAt: question.updatedAt.toISO(),
      }
    })
  }

  /**
   * Delete a question
   */
  async destroy({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()

    const question = await Question.query()
      .where('id', params.id)
      .preload('quiz')
      .firstOrFail()

    // Verify quiz ownership
    if (question.quiz.userId !== user.id) {
      return response.forbidden({ message: 'Unauthorized' })
    }

    await question.delete()

    return response.ok({
      message: 'Question deleted successfully'
    })
  }

  /**
   * Reorder questions in a quiz
   */
  async reorder({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const { questionIds } = await request.validateUsing(reorderQuestionsValidator)

    // Verify quiz ownership
    const quiz = await Quiz.query()
      .where('id', params.quizId)
      .where('user_id', user.id)
      .firstOrFail()

    // Update order positions
    for (let i = 0; i < questionIds.length; i++) {
      await Question.query()
        .where('id', questionIds[i])
        .where('quiz_id', quiz.id)
        .update({ orderPosition: i })
    }

    return response.ok({
      message: 'Questions reordered successfully'
    })
  }
}
