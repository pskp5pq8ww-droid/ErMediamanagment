import type { Config } from "tailwindcss";

/**
 * ERA Digital Management — premium dark design tokens.
 * Palette is intentionally small: deep navy/black backgrounds, electric blue
 * + cyan accents, and a restrained text scale.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#020611",
          950: "#020611",
          900: "#050B18",
          800: "#07111F",
        },
        blue: {
          DEFAULT: "#007BFF",
          600: "#006DFF",
          500: "#007BFF",
          400: "#1E8CFF",
          logo: "#016AFB",
        },
        cyan: {
          DEFAULT: "#00D8FF",
          500: "#00D8FF",
          400: "#38E8FF",
        },
        ink: {
          DEFAULT: "#FFFFFF",
          100: "#FFFFFF",
          300: "#C8D0DD",
          500: "#7D8BA3",
        },
        line: "rgba(255,255,255,0.08)",
        glass: "rgba(255,255,255,0.04)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "0",
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        glow: "0 0 80px rgba(0,120,255,0.45)",
        "glow-cyan": "0 0 60px rgba(0,216,255,0.35)",
        card: "0 24px 60px -24px rgba(0,0,0,0.8)",
      },
      backgroundImage: {
        "blue-gradient":
          "linear-gradient(135deg, #1E8CFF 0%, #007BFF 45%, #00D8FF 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.08)" },
        },
        "gradient-drift": {
          "0%": { transform: "translate3d(-4%, -2%, 0) scale(1.1)" },
          "100%": { transform: "translate3d(4%, 2%, 0) scale(1.15)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(16px)" },
        },
      },
      animation: {
        bob: "bob 2.4s ease-in-out infinite",
        "glow-pulse": "glow-pulse 6s ease-in-out infinite",
        "gradient-drift": "gradient-drift 18s ease-in-out infinite alternate",
        float: "float 7s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
