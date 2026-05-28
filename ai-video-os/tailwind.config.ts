import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#05070c",
        panel: "#0c1017",
        panelAlt: "#121824",
        ink: "#f5f7fb",
        mist: "#8b93a8",
        accent: "#8c7cff",
        accentSoft: "#5648d9",
        signal: "#77d6c1",
        warning: "#f4c067"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"]
      },
      boxShadow: {
        cinematic: "0 32px 120px rgba(0, 0, 0, 0.42)",
        glow: "0 0 0 1px rgba(140, 124, 255, 0.25), 0 12px 44px rgba(85, 72, 217, 0.22)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;