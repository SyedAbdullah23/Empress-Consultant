import Contact from '../models/Contact.js'
import { sendContactEmail } from '../services/emailService.js'

/**
 * Contact controller
 * Handles contact form submissions
 */
export const contactController = {
  /**
   * Submit contact form
   * Saves to database and sends email notifications
   */
  submitContact: async (req, res) => {
    try {
      const { name, email, subject, message } = req.body

      // Save contact to database
      const contact = new Contact({
        name,
        email,
        subject,
        message
      })

      const savedContact = await contact.save()

      // Send email notifications (non-blocking)
      sendContactEmail(savedContact).catch(err => {
        console.error('Error sending email:', err)
        // Don't fail the request if email fails
      })

      // Return success response
      res.status(201).json({
        success: true,
        message: 'Contact form submitted successfully',
        data: {
          id: savedContact._id,
          name: savedContact.name,
          email: savedContact.email,
          subject: savedContact.subject,
          createdAt: savedContact.createdAt
        }
      })
    } catch (error) {
      console.error('Error submitting contact form:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to submit contact form',
        message: error.message
      })
    }
  }
}

