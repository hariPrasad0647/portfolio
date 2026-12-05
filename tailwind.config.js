/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: token("paper"), deep: token("paper-deep") },
        card: token("card"),
        ink: { DEFAULT: token("ink"), soft: token("ink-soft") },
        line: token("line"),
        clay: { DEFAULT: token("clay"), soft: token("clay-soft") },
        sage: { DEFAULT: token("sage"), soft: token("sage-soft") },
        honey: { DEFAULT: token("honey"), soft: token("honey-soft") },
        rose: { DEFAULT: token("rose"), soft: token("rose-soft") },
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Nunito Variable"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        blob: "2rem 2.4rem 2.2rem 2.6rem",
      },
      boxShadow: {
        cozy: "0 1px 0 rgb(var(--shadow) / 0.06), 0 10px 30px -12px rgb(var(--shadow) / 0.25)",
        lift: "0 2px 0 rgb(var(--shadow) / 0.06), 0 22px 40px -16px rgb(var(--shadow) / 0.35)",
      },
      screens: { xs: "380px" },
      keyframes: {
        steam: {
          "0%": { transform: "translateY(4px)", opacity: "0" },
          "40%": { opacity: "0.9" },
          "100%": { transform: "translateY(-10px)", opacity: "0" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        steam: "steam 2.6s ease-out infinite",
        sway: "sway 6s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
