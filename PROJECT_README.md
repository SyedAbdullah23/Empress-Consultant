# Empress Consultant - Full Stack Website

A modern, professional full-stack website for Empress Consultant built with React (Vite) frontend and Node.js (Express) backend.

## Project Structure

```
empress-frontend/    # React + Vite frontend
empress-backend/     # Node.js + Express backend
```

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd empress-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment:
   ```bash
   cp .env.example .env
   # Edit .env and set VITE_API_URL=http://localhost:5000
   ```

4. Add logo:
   - Place your logo file at `src/assets/logo.svg` (or update the import in `Header.jsx`)

5. Start development server:
   ```bash
   npm run dev
   ```
   
   Frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd empress-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment:
   ```bash
   cp env.example .env
   # Edit .env with your MongoDB URI and email credentials
   ```

4. Start development server:
   ```bash
   npm run dev
   ```
   
   Backend API will be available at `http://localhost:5000`

## Features

### Frontend
- ⚡️ React 18 with Vite
- 🎨 Tailwind CSS styling
- 📱 Fully responsive design
- 🎯 Professional color palette
- 📝 Contact form with validation
- 🔗 API integration

### Backend
- 🚀 Express.js REST API
- 🍃 MongoDB with Mongoose
- 📧 Email notifications (Nodemailer)
- ✅ Input validation
- 🔒 Environment-based configuration

## Pages

- **Home** (`/`) - Landing page with hero section
- **About** (`/about`) - About us information
- **Services** (`/services`) - Services overview
- **Contact** (`/contact`) - Contact form and email information

## API Endpoints

- `GET /health` - Health check
- `POST /api/contact` - Submit contact form

## Color Palette

- **Primary (Navy):** `#0A2540`
- **Accent (Warm Gold):** `#C08B4A`
- **Neutral (Beige):** `#F5F2EA`
- **Text (Dark Charcoal):** `#1F2933`

## Development

Both frontend and backend support hot-reload during development:
- Frontend: `npm run dev` (Vite)
- Backend: `npm run dev` (Nodemon)

## Production Build

### Frontend
```bash
cd empress-frontend
npm run build
```
Output will be in `dist/` directory.

### Backend
```bash
cd empress-backend
npm start
```

## License

Copyright © 2024 Empress Consultant. All rights reserved.

