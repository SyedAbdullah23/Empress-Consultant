import nodemailer from 'nodemailer'

/**
 * Email service using nodemailer
 * Sends contact form notifications to info and billing emails
 */

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })
}

/**
 * Send contact form email to info and billing addresses
 * @param {Object} contact - Contact document from database
 */
export const sendContactEmail = async (contact) => {
  try {
    const transporter = createTransporter()

    // Email content
    const mailOptions = {
      from: `"Empress Consultant Contact Form" <${process.env.EMAIL_USER}>`,
      to: ['info@empressconsultant.com', 'billing@empressconsultant.com'],
      subject: `New Contact Form Submission: ${contact.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0A2540;">New Contact Form Submission</h2>
          <div style="background-color: #F5F2EA; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Name:</strong> ${contact.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${contact.email}">${contact.email}</a></p>
            <p><strong>Subject:</strong> ${contact.subject}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background-color: white; padding: 15px; border-radius: 3px;">${contact.message}</p>
          </div>
          <p style="color: #666; font-size: 12px;">
            Submitted on: ${new Date(contact.createdAt).toLocaleString()}
          </p>
        </div>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${contact.name}
        Email: ${contact.email}
        Subject: ${contact.subject}
        
        Message:
        ${contact.message}
        
        Submitted on: ${new Date(contact.createdAt).toLocaleString()}
      `
    }

    // Send email
    const info = await transporter.sendMail(mailOptions)
    console.log('Contact email sent:', info.messageId)
    return info
  } catch (error) {
    console.error('Error sending contact email:', error)
    throw error
  }
}

