import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import GameSession from './game_session.js'
import TeamMember from './team_member.js'

export default class Team extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare gameSessionId: number

  @column()
  declare teamName: string

  @column()
  declare color: string | null

  @column()
  declare totalScore: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  // Relationships
  @belongsTo(() => GameSession)
  declare gameSession: BelongsTo<typeof GameSession>

  @hasMany(() => TeamMember)
  declare members: HasMany<typeof TeamMember>
}
