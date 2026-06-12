/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          dark: '#1C2E1E',
          light: '#4D6D47',
          accent: '#EAECE9',
        }
      }
    },
  },
  plugins: [],
}
