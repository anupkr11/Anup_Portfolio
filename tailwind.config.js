/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Inter"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        noir: {
          950: "#050505",
          900: "#0a0a0a",
          850: "#111111",
          800: "#171717",
          700: "#262626",
          400: "#a3a3a3",
          200: "#e5e5e5",
          50: "#fafafa",
        },
      },
    },
  },
  plugins: [],
};
