/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        civic: "#16A34A",
        accent: "#F59E0B",
        ink: "#172033",
        paper: "#F8FAFC",
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans Devanagari", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 35px rgba(15, 23, 42, 0.10)",
      },
    },
  },
  plugins: [],
};
