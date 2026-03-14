import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'player_answers'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('game_player_id').unsigned().references('id').inTable('game_players').onDelete('CASCADE')
      table.integer('question_id').unsigned().references('id').inTable('questions').onDelete('CASCADE')
      table.integer('answer_id').unsigned().nullable().references('id').inTable('answers').onDelete('SET NULL')
      table.text('text_answer').nullable()
      table.integer('time_taken') // milliseconds
      table.integer('points_earned').defaultTo(0)

      table.timestamp('answered_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
