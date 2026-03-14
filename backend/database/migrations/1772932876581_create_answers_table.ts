import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'answers'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('question_id').unsigned().references('id').inTable('questions').onDelete('CASCADE')
      table.text('answer_text').notNullable()
      table.boolean('is_correct').defaultTo(false)
      table.string('color', 20).nullable() // red, blue, yellow, green
      table.integer('order_position').notNullable()

      table.timestamp('created_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
