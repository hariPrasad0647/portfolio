/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: token("cream"), deep: token("cream-deep") },
        card: token("card"),
        ink: { DEFAULT: token("ink"), soft: token("ink-soft") },
        line: token("line"),
        outline: token("outline"),
        rust: token("rust"),
        orange: { DEFAULT: token("orange"), soft: token("orange-soft") },
        pine: { DEFAULT: token("pine"), soft: token("pine-soft") },
        mustard: {
          DEFAULT: token("mustard"),
          soft: token("mustard-soft"),
          ink: token("mustard-ink"),
        },
        night: token("night"),
      },
      fontFamily: {
        display: ['"Bebas Neue"', "Impact", "sans-serif"],
        sans: ['"Nunito Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        "retro-sm": "3px 3px 0 0 rgb(var(--outline))",
        retro: "5px 5px 0 0 rgb(var(--outline))",
        "retro-lg": "9px 9px 0 0 rgb(var(--outline))",
      },
      screens: { xs: "380px" },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.35", transform: "scale(0.75)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-1.6deg)" },
          "50%": { transform: "rotate(1.6deg)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-7px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-6px) rotate(-4deg)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(14px) scaleX(0.9)" },
          "35%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateY(-22px) scaleX(1.1)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        wiggle: {
          "0%, 100%": { transform: "rotate(-5deg) scale(1.08)" },
          "50%": { transform: "rotate(5deg) scale(1.08)" },
        },
      },
      animation: {
        twinkle: "twinkle 3.2s ease-in-out infinite",
        sway: "sway 5s ease-in-out infinite",
        bob: "bob 4s ease-in-out infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
        steam: "steam 3s ease-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        marquee: "marquee 34s linear infinite",
        wiggle: "wiggle 0.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
