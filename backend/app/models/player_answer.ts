import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import GamePlayer from './game_player.js'
import Question from './question.js'
import Answer from './answer.js'

export default class PlayerAnswer extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare gamePlayerId: number

  @column()
  declare questionId: number

  @column()
  declare answerId: number | null

  @column()
  declare textAnswer: string | null

  @column()
  declare timeTaken: number

  @column()
  declare pointsEarned: number

  @column.dateTime({ autoCreate: true })
  declare answeredAt: DateTime

  // Relationships
  @belongsTo(() => GamePlayer)
  declare player: BelongsTo<typeof GamePlayer>

  @belongsTo(() => Question)
  declare question: BelongsTo<typeof Question>

  @belongsTo(() => Answer)
  declare answer: BelongsTo<typeof Answer>
}
