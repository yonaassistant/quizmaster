import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'game_players'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('game_session_id').unsigned().references('id').inTable('game_sessions').onDelete('CASCADE')
      table.string('nickname', 100).notNullable()
      table.integer('score').defaultTo(0)

      table.timestamp('joined_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
