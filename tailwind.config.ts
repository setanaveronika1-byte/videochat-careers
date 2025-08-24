import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff1f6",
          100: "#ffe4ee",
          200: "#fec7de",
          300: "#f99ec4",
          400: "#f26aa2",
          500: "#e83f86",
          600: "#d22376",
          700: "#b51966",
          800: "#951955",
          900: "#7c1848"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(232,63,134,0.12)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    },
  },
  plugins: [],
};
export default config;
