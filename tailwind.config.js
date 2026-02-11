/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        softPink: '#fff0f3',
        deepRed: '#c9184a',
      },
      fontFamily: {
        handwriting: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'serif'],
      }
    },
  },
  plugins: [],
}
