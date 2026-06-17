/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B5D2A', // Primary green
          dark: '#063F22',    // Dark green
          light: '#13823d',
        },
        accent: {
          DEFAULT: '#E59A16', // Accent orange/gold
          light: '#f5b033',
        },
        background: {
          DEFAULT: '#FAFAF7', // Soft cream
          white: '#FFFFFF',
        },
        border: {
          DEFAULT: '#E5E7E0'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
