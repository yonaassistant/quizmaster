import app from '@adonisjs/core/services/app'
import { randomUUID } from 'node:crypto'
import type { HttpContext } from '@adonisjs/core/http'

export default class UploadsController {
  /**
   * Upload an image
   */
  async image({ request, response }: HttpContext) {
    const image = request.file('image', {
      size: '5mb',
      extnames: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    })

    if (!image) {
      return response.badRequest({ message: 'Image file is required' })
    }

    if (!image.isValid) {
      return response.badRequest({ 
        message: 'Invalid image file',
        errors: image.errors 
      })
    }

    // Generate unique filename
    const fileName = `${randomUUID()}.${image.extname}`
    
    // Move to public/uploads directory
    await image.move(app.publicPath('uploads'), {
      name: fileName,
    })

    // Return URL
    const url = `/uploads/${fileName}`

    return response.ok({
      data: {
        url,
        filename: fileName,
        size: image.size,
        extname: image.extname,
      }
    })
  }
}
