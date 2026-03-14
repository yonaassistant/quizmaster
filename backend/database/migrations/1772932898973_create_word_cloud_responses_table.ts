import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'word_cloud_responses'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('question_id').unsigned().references('id').inTable('questions').onDelete('CASCADE')
      table.integer('game_session_id').unsigned().references('id').inTable('game_sessions').onDelete('CASCADE')
      table.text('word').notNullable()
      table.integer('count').defaultTo(1)

      table.timestamp('created_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
