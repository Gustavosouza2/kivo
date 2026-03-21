/** @type {import('tailwindcss').Config} */
import { themeColors } from "./src/theme";

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ...themeColors,
      },

      fontFamily: {
        sans: ["Inter_400Regular", "sans-serif"],
        medium: ["Inter_600SemiBold", "sans-serif"],
        bold: ["Inter_700Bold", "sans-serif"],
      },
    },
  },
  plugins: [],
};
