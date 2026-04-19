/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cosmos: {
          900: '#0b1020',
          800: '#131a35',
          700: '#1d2852',
        },
      },
    },
  },
  plugins: [],
}

