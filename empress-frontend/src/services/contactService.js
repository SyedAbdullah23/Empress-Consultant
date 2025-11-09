import api from '../api/axios'

/**
 * Contact service for handling contact form submissions
 */
export const contactService = {
  /**
   * Submit contact form to backend
   * @param {Object} formData - Contact form data (name, email, subject, message)
   * @returns {Promise} API response
   */
  submitContact: async (formData) => {
    try {
      const response = await api.post('/api/contact', formData)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  }
}

