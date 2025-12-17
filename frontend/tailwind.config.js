/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#4ade80', // green-400
          DEFAULT: '#16a34a', // green-600
          dark: '#14532d', // green-900
        }
      }
    },
  },
  plugins: [],
}
