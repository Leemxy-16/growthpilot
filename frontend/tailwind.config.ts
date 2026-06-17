import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f2ff",
          100: "#ebe7ff",
          500: "#6d5dfc",
          600: "#5847e8",
          700: "#4533c7",
          950: "#17103f"
        }
      },
      boxShadow: {
        soft: "0 24px 80px rgba(31, 20, 74, 0.14)"
      }
    }
  },
  plugins: []
} satisfies Config;
