import express from 'express'
import { contactController } from '../controllers/contactController.js'
import { validateContact } from '../validators/contactValidator.js'

const router = express.Router()

/**
 * POST /api/contact
 * Submit contact form
 * Validates input and sends email notifications
 */
router.post('/contact', validateContact, contactController.submitContact)

export default router

