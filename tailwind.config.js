/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#a3b18a', // The user's primary hue based on previous styles
          600: '#588157',
          700: '#3a5a40',
          800: '#344e41',
          900: '#202c24',
        },
        surface: {
          light: '#f5f5f5',
          dark: '#1e1e1e'
        }
      },
      fontFamily: {
        serif: ['Inter_400Regular'], // Or the specific font user loaded
        sans: ['Manrope_400Regular']
      }
    },
  },
  plugins: [],
}
