/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },
      colors: {
        ink: "#f0efeb",
        paper: "#111214",
        muted: "#a0a1a5",
        line: "#36373b",
        accent: "#b8b9bd"
      }
    },
  },
  plugins: [],
}
