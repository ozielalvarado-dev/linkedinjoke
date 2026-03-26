/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      colors: {
        linkedin: { 500: '#0a66c2', 600: '#004182', 700: '#00325e' },
      },
    },
  },
  plugins: [],
};
