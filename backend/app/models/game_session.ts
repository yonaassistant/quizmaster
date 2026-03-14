import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Quiz from './quiz.js'
import User from './user.js'
import GamePlayer from './game_player.js'
import Team from './team.js'

export default class GameSession extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare quizId: number

  @column()
  declare hostId: number

  @column()
  declare gamePin: string

  @column()
  declare gameMode: string

  @column()
  declare status: string

  @column()
  declare currentQuestionIndex: number

  @column()
  declare showQuestionsOnDevices: boolean

  @column()
  declare timerEnabled: boolean

  @column()
  declare teamModeEnabled: boolean

  @column()
  declare playersPerTeam: number

  @column.dateTime()
  declare startedAt: DateTime | null

  @column.dateTime()
  declare endedAt: DateTime | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  // Relationships
  @belongsTo(() => Quiz)
  declare quiz: BelongsTo<typeof Quiz>

  @belongsTo(() => User, { foreignKey: 'hostId' })
  declare host: BelongsTo<typeof User>

  @hasMany(() => GamePlayer)
  declare players: HasMany<typeof GamePlayer>

  @hasMany(() => Team)
  declare teams: HasMany<typeof Team>
}
