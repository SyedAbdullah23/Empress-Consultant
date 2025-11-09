# Empress Consultant - Backend API

Node.js + Express backend API for Empress Consultant website with MongoDB and email notifications.

## Features

- 🚀 Express.js REST API
- 🍃 MongoDB with Mongoose
- 📧 Email notifications with Nodemailer
- ✅ Input validation with express-validator
- 🔒 Environment variable configuration
- 📝 Contact form endpoint

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- Email account with SMTP access (Gmail, Outlook, etc.)

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/empress_consultant
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   NODE_ENV=development
   ```

3. **MongoDB Setup:**
   - Install MongoDB locally, or
   - Use MongoDB Atlas (cloud): Update `MONGO_URI` with your Atlas connection string
   - The database will be created automatically on first connection

4. **Email Configuration:**
   - For Gmail: Use an App Password (not your regular password)
     - Go to Google Account → Security → 2-Step Verification → App passwords
   - For other providers: Use appropriate SMTP settings

5. **Start the server:**
   ```bash
   # Development (with nodemon)
   npm run dev
   
   # Production
   npm start
   ```
   
   The API will be available at `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/health`
  - Returns server status

### Contact Form
- **POST** `/api/contact`
  - Submit contact form
  - **Request Body:**
    ```json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Inquiry",
      "message": "Your message here"
    }
    ```
  - **Success Response (201):**
    ```json
    {
      "success": true,
      "message": "Contact form submitted successfully",
      "data": {
        "id": "...",
        "name": "John Doe",
        "email": "john@example.com",
        "subject": "Inquiry",
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    }
    ```
  - **Error Response (400/500):**
    ```json
    {
      "success": false,
      "error": "Validation failed",
      "errors": [...]
    }
    ```

## Project Structure

```
src/
  ├── config/
  │   └── db.js              # MongoDB connection
  ├── controllers/
  │   └── contactController.js  # Contact form controller
  ├── routes/
  │   └── contactRoutes.js   # API routes
  ├── models/
  │   └── Contact.js         # Contact Mongoose model
  ├── services/
  │   └── emailService.js    # Email sending service
  ├── validators/
  │   └── contactValidator.js  # Input validation
  ├── utils/
  │   └── mailer.js          # Email utility (re-export)
  ├── app.js                 # Express app configuration
  └── server.js              # Server entry point
```

## Database Schema

### Contact Model
```javascript
{
  name: String (required, max 100 chars)
  email: String (required, valid email)
  subject: String (required, max 200 chars)
  message: String (required, 10-2000 chars)
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

## Email Notifications

When a contact form is submitted:
- The submission is saved to MongoDB
- Email notifications are sent to:
  - `info@empressconsultant.com`
  - `billing@empressconsultant.com`
- Email sending is non-blocking (won't fail the request if email fails)

## Development

- Uses `nodemon` for auto-restart during development
- CORS enabled for frontend integration
- Error handling middleware included

## Testing

Test the API using curl or Postman:

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message"
  }'
```

## License

Copyright © 2024 Empress Consultant. All rights reserved.

