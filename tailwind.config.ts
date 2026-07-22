import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F172A", // Slate Dark - primary
          800: "#16213A",
          700: "#1E293B",
          600: "#334155",
          400: "#64748B",
        },
        signal: {
          DEFAULT: "#10B981", // Emerald - accent
          600: "#0EA271",
          700: "#0C8B62",
          50: "#ECFDF5",
        },
        canvas: "#F8FAFC", // soft background
      },
      fontFamily: {
        sans: ["var(--font-cairo)", "Tahoma", "Arial", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
      },
      boxShadow: {
        soft: "0 1px 2px 0 rgb(15 23 42 / 0.04), 0 1px 6px -1px rgb(15 23 42 / 0.06)",
        card: "0 2px 8px -2px rgb(15 23 42 / 0.08)",
      },
      keyframes: {
        "pulse-line": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "pulse-line": "pulse-line 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
