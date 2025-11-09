# Empress Consultant - Frontend

Modern React frontend for Empress Consultant website built with Vite, React, and Tailwind CSS.

## Features

- ⚡️ Fast development with Vite
- ⚛️ React 18 with React Router
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive design
- 🎯 Professional color palette
- 📝 Contact form with validation
- 🔗 API integration ready

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set your API URL:
   ```
   VITE_API_URL=http://localhost:5000
   ```

3. **Add logo:**
   - Place your logo file (with transparent background) at `src/assets/logo.svg`
   - The logo should be in SVG format for best results
   - If using a different format, update the import in `src/components/Header.jsx`

4. **Start development server:**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
  ├── assets/          # Static assets (images, logos)
  ├── components/      # Reusable React components
  │   ├── Header.jsx
  │   └── Footer.jsx
  ├── pages/           # Page components
  │   ├── Home.jsx
  │   ├── About.jsx
  │   ├── Services.jsx
  │   └── Contact.jsx
  ├── layouts/         # Layout components
  │   └── Layout.jsx
  ├── styles/          # Global styles
  │   └── index.css
  ├── api/             # API configuration
  │   └── axios.js
  ├── services/        # API service functions
  │   └── contactService.js
  ├── hooks/           # Custom React hooks
  ├── utils/           # Utility functions
  ├── App.jsx          # Main app component
  └── main.jsx         # Entry point
```

## Color Palette

- **Primary (Navy):** `#0A2540`
- **Accent (Warm Gold):** `#C08B4A`
- **Neutral (Beige):** `#F5F2EA`
- **Text (Dark Charcoal):** `#1F2933`

## Pages

- **Home** (`/`) - Landing page with hero section
- **About** (`/about`) - About us page
- **Services** (`/services`) - Services overview
- **Contact** (`/contact`) - Contact form and email information

## API Integration

The frontend is configured to communicate with the backend API. Make sure the backend is running and the `VITE_API_URL` environment variable is set correctly.

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## License

Copyright © 2024 Empress Consultant. All rights reserved.

