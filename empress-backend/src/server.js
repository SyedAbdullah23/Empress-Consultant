import app from './app.js'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'

// Load environment variables
dotenv.config()

const PORT = process.env.PORT || 5000

/**
 * Start the server and connect to database
 */
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB()
    
    // Start Express server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`)
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()

