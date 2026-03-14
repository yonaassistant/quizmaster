import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import GameSession from './game_session.js'
import PlayerAnswer from './player_answer.js'

export default class GamePlayer extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare gameSessionId: number

  @column()
  declare nickname: string

  @column()
  declare score: number

  @column.dateTime({ autoCreate: true })
  declare joinedAt: DateTime

  // Relationships
  @belongsTo(() => GameSession)
  declare gameSession: BelongsTo<typeof GameSession>

  @hasMany(() => PlayerAnswer)
  declare answers: HasMany<typeof PlayerAnswer>
}
