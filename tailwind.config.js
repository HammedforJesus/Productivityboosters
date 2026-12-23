/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#102d2b",
        leaf: "#1d5b4b",
        lime: "#c5d86d",
        sand: "#f6f3eb",
        ink: "#172321",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 55px rgba(16, 45, 43, 0.1)",
      },
    },
  },
  plugins: [],
};
