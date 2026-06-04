import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sao: {
          cyan: "#3fe0ff",
          cyan2: "#11b9e6",
          deep: "#04070f",
          night: "#060d1f",
          panel: "#0a1a33",
          line: "#46c6ee",
          hp: "#4be08a",
          amber: "#ffce6b",
          rose: "#ff5a7a",
          // SAO system-menu palette (light + orange)
          orange: "#f5a623",
          orange2: "#ffb733",
          ink: "#34343c",
          ink2: "#7a7a84",
          card: "#f6f6f8",
          cardline: "#e2e2e8",
        },
        // per-project accents
        suno: "#3aa0ff",
        driver: "#ff6a4d",
        gym: "#43e08a",
        filter: "#a987ff",
        terminal: "#48ffa0",
        mazer: "#36e0d4",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        hud: ["var(--font-hud)", "Rajdhani", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 18px rgba(63,224,255,0.45), 0 0 60px rgba(20,140,220,0.25)",
        "glow-sm": "0 0 10px rgba(63,224,255,0.5)",
      },
      keyframes: {
        "dive-streak": {
          "0%": { transform: "translateY(-30vh) scaleY(1)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(130vh) scaleY(2.4)", opacity: "0" },
        },
        "dive-zoom": {
          "0%": { transform: "scale(0.2)", opacity: "0" },
          "60%": { opacity: "1" },
          "100%": { transform: "scale(14)", opacity: "0" },
        },
        "float-y": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "panel-in": {
          "0%": { transform: "translateY(10px) scale(0.96)", opacity: "0" },
          "100%": { transform: "translateY(0) scale(1)", opacity: "1" },
        },
        "menu-in": {
          "0%": { transform: "translateX(40px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        "rise": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "10%": { opacity: "0.8" },
          "100%": { transform: "translateY(-120vh)", opacity: "0" },
        },
        "sweep": {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        blink: {
          "0%,49%": { opacity: "1" },
          "50%,100%": { opacity: "0" },
        },
      },
      animation: {
        "dive-zoom": "dive-zoom 2.4s ease-in forwards",
        "float-y": "float-y 7s ease-in-out infinite",
        "panel-in": "panel-in 0.22s ease-out",
        "menu-in": "menu-in 0.25s ease-out",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
        "spin-slow": "spin-slow 16s linear infinite",
        blink: "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
