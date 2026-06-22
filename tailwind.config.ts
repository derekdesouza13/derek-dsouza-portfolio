import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        canvas: "#0B0E14",
        surface: "#11151D",
        "surface-raised": "#161B25",
        border: {
          DEFAULT: "#1F2530",
          subtle: "#171C26",
        },
        ink: {
          DEFAULT: "#E7ECF3",
          muted: "#8B95A7",
          faint: "#5B6477",
        },
        accent: {
          DEFAULT: "#5B8DEF",
          dim: "#3D5FA8",
          soft: "#D6E2FF",
        },
        signal: {
          live: "#3DDC97",
          warn: "#F5A623",
          error: "#F2545B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-lg": ["clamp(2.75rem, 5vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 3.2vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, #161B25 1px, transparent 1px), linear-gradient(to bottom, #161B25 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        blink: "blink 1.1s steps(2, start) infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        blink: { "50%": { opacity: "0" } },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      borderRadius: {
        xl: "0.875rem",
      },
    },
  },
  plugins: [],
};

export default config;
