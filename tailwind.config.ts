import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0B1220",
        "navy-soft": "#111A2C",
        ink: "#0F172A",
        slate: "#64748B",
        "slate-light": "#94A3B8",
        line: "#E4E9F0",
        panel: "#EAEFF5",
        "panel-2": "#F5F7FA",
        gold: "#F0A93A",
        "gold-dark": "#C97F1C",
        badge: "#F1F5F9",
        green: "#2F8F5B",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      borderRadius: {
        DEFAULT: "6px",
      },
      maxWidth: {
        container: "1240px",
      },
      container: {
        center: true,
        padding: "2rem",
      },
    },
  },
  plugins: [],
};
export default config;
