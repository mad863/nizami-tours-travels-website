import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        nizamiGreen: "#0f6b4f",
        nizamiGreenDark: "#0a4b39",
        nizamiGold: "#c49a34",
        nizamiInk: "#14201c"
      },
      boxShadow: {
        soft: "0 14px 40px rgba(15, 107, 79, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
