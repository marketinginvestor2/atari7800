/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Rajdhani', 'sans-serif'],
      },
      colors: {
        atari: {
          red: '#E4002B',
          black: '#111111',
          gray: '#2C2C2C',
          silver: '#D1D5DB',
        }
      }
    },
  },
  plugins: [],
}