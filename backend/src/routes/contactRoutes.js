import express from 'express'
import { body } from 'express-validator'
import * as contactController from '../controllers/contactController.js'

const router = express.Router()

// POST /api/contact - Submit contact form
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Имя обязательно'),
    body('email').isEmail().withMessage('Некорректный email'),
    body('phone').optional().trim(),
    body('message').trim().notEmpty().withMessage('Сообщение обязательно')
  ],
  contactController.submitContactForm
)

export default router
