import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Question from './question.js'
import GameSession from './game_session.js'

export default class WordCloudResponse extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare questionId: number

  @column()
  declare gameSessionId: number

  @column()
  declare word: string

  @column()
  declare count: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  // Relationships
  @belongsTo(() => Question)
  declare question: BelongsTo<typeof Question>

  @belongsTo(() => GameSession)
  declare gameSession: BelongsTo<typeof GameSession>
}
