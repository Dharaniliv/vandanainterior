export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#14100d",
        soot: "#1e1915",
        bone: "#f4efe6",
        parchment: "#e7dccb",
        taupe: "#a8947d",
        brass: "#b49362",
        moss: "#31372d",
        clay: "#805f4b",
      },
      boxShadow: {
        soft: "0 28px 90px rgba(20, 16, 13, 0.18)",
        glow: "0 0 80px rgba(180, 147, 98, 0.22)",
      },
    },
  },
  plugins: [],
};