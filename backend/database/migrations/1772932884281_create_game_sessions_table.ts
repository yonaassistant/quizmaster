import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'game_sessions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('quiz_id').unsigned().references('id').inTable('quizzes').onDelete('CASCADE')
      table.integer('host_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.string('game_pin', 6).unique().notNullable()
      table.string('game_mode', 20).defaultTo('classic') // classic, team, challenge
      table.string('status', 20).defaultTo('waiting') // waiting, active, finished
      table.integer('current_question_index').defaultTo(0)
      table.boolean('show_questions_on_devices').defaultTo(false)
      table.boolean('timer_enabled').defaultTo(true)
      table.boolean('team_mode_enabled').defaultTo(false)
      table.integer('players_per_team').defaultTo(2)

      table.timestamp('started_at').nullable()
      table.timestamp('ended_at').nullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
