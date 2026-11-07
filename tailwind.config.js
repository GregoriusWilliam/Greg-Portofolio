module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        primary: "Poppins, sans-serif",
        pixel: ["'VT323'", "monospace"],
        title: ["'Silkscreen'", "cursive"],
        label: ["'Roboto Condensed'", "'Arial Narrow'", "sans-serif"],
      },
      colors: {
        ink: "#0f172a",
        sky: "#7cc4ff",
        sun: "#ffd23f",
        coral: "#ff6b6b",
      },
      boxShadow: {
        pop: "4px 4px 0 #0f172a",
        "pop-lg": "6px 6px 0 #0f172a",
        "pop-sm": "2px 2px 0 #0f172a",
      },
    },
  },
  plugins: [],
};
