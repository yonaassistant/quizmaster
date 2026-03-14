import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Quiz from './quiz.js'
import Answer from './answer.js'

export default class Question extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare quizId: number

  @column()
  declare questionText: string

  @column()
  declare questionType: string

  @column()
  declare timeLimit: number

  @column()
  declare points: number

  @column()
  declare imageUrl: string | null

  @column()
  declare youtubeUrl: string | null

  @column()
  declare allowMultipleCorrect: boolean

  @column()
  declare caseSensitive: boolean

  @column()
  declare correctTextAnswer: string | null

  @column()
  declare imageReveal: boolean

  @column()
  declare orderPosition: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  // Relationships
  @belongsTo(() => Quiz)
  declare quiz: BelongsTo<typeof Quiz>

  @hasMany(() => Answer)
  declare answers: HasMany<typeof Answer>
}
