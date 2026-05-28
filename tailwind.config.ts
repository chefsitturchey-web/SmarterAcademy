import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pink: {
          DEFAULT: "#ff1f8f",
          light: "#ff5fb0",
          soft: "#ffe1ef",
          bg: "#fff5fa",
        },
        blue: {
          DEFAULT: "#2b6cf6",
          soft: "#dfe8fd",
        },
        purple: {
          DEFAULT: "#8b5cf6",
          soft: "#f3eafe",
        },
        ink: {
          DEFAULT: "#1a1033",
          2: "#2d1f4f",
        },
        muted: "#6b6580",
        "muted-light": "#a8a3b8",
        border: "#ede9f5",
        canvas: "#f7f5fb",
      },
      fontFamily: {
        display: ["Fredoka", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        sm: "0 2px 8px rgba(26, 16, 51, 0.06)",
        md: "0 8px 24px rgba(26, 16, 51, 0.08)",
        lg: "0 20px 50px rgba(26, 16, 51, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
