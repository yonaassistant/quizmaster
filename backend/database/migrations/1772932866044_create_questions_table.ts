import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'questions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('quiz_id').unsigned().references('id').inTable('quizzes').onDelete('CASCADE')
      table.text('question_text').notNullable()
      table.string('question_type', 50).notNullable() // multiple_choice, true_false, type_answer, etc.
      table.integer('time_limit').defaultTo(20) // seconds
      table.integer('points').defaultTo(1000) // 0, 1000, or 2000
      table.string('image_url', 500).nullable()
      table.string('youtube_url', 500).nullable()
      table.boolean('allow_multiple_correct').defaultTo(false)
      table.boolean('case_sensitive').defaultTo(false)
      table.text('correct_text_answer').nullable()
      table.boolean('image_reveal').defaultTo(false)
      table.integer('order_position').notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
