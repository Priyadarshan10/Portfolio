import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        canvas: "#0D0D0D",
        panel: "#111111",
        raised: "#1A1A1A",
        paper: "#FFFFFF",
        soft: "#D9D9D9",
        muted: "#8C8C8C"
      },
      fontFamily: {
        sans: ["Geist", "Inter", "Arial", "sans-serif"]
      },
      maxWidth: {
        page: "1440px"
      },
      spacing: {
        section: "8rem"
      }
    }
  },
  plugins: []
};

export default config;
