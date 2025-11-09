/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A2540',
        accent: '#C08B4A',
        neutral: '#F5F2EA',
        text: '#1F2933',
      },
    },
  },
  plugins: [],
}

