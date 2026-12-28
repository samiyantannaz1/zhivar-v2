import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fbf9f7",
        taupe: "#e0d8d2",
        ink: "#3a3330",
        blush: "#dcb6a0",
        accent: "#dfb9a2",
        tan: "#c9ab8c",
        rose: "#f0dbd0",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-fa)", "serif"],
        sans: ["var(--font-sans)", "var(--font-fa)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
