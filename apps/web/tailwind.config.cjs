module.exports = {
  content: ["./public/prototype.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        obsidian: "#020617",
        slatepanel: "#0f172a",
      },
    },
  },
};
