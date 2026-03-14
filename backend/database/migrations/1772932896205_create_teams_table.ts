import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'teams'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('game_session_id').unsigned().references('id').inTable('game_sessions').onDelete('CASCADE')
      table.string('team_name', 100).notNullable()
      table.string('color', 20).nullable()
      table.integer('total_score').defaultTo(0)

      table.timestamp('created_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
