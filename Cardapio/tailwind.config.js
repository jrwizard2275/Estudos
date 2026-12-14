/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./script.js",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "home": "url('../imagens/bg.png')"
      }
    },
  },
  plugins: [],
}

