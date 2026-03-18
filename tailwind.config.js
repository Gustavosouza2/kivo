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
    },
  },
  plugins: [],
};
