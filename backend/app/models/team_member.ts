import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Team from './team.js'
import GamePlayer from './game_player.js'

export default class TeamMember extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare teamId: number

  @column()
  declare gamePlayerId: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  // Relationships
  @belongsTo(() => Team)
  declare team: BelongsTo<typeof Team>

  @belongsTo(() => GamePlayer)
  declare player: BelongsTo<typeof GamePlayer>
}
