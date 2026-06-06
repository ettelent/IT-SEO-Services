import { validationResult } from 'express-validator'
import { query } from '../config/database.js'

// Submit contact form
export const submitContactForm = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      })
    }

    const { name, email, phone, message } = req.body

    // Save to database
    const result = await query(
      `INSERT INTO contact_messages (name, email, phone, message, status)
       VALUES (?, ?, ?, ?, 'new')`,
      [name, email, phone || null, message]
    )

    // TODO: Send email notification to admin
    // TODO: Send confirmation email to user

    res.status(201).json({
      success: true,
      message: 'Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.',
      data: {
        id: result.insertId
      }
    })
  } catch (error) {
    console.error('Error submitting contact form:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка при отправке сообщения. Пожалуйста, попробуйте позже.'
    })
  }
}
