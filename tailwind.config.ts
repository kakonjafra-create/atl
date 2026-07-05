import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050607",
        graphite: "#0C0E11",
        slate2: "#14171C",
        line: "rgba(255,255,255,0.08)",
        silver: "#C7CDD6",
        mist: "#8A93A0",
        electric: "#1E6FFF",
        cyanSoft: "#5FD4E8",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        wide2: "0.22em",
      },
      boxShadow: {
        glow: "0 0 80px rgba(30,111,255,0.25)",
        card: "0 1px 0 rgba(255,255,255,0.06) inset, 0 20px 60px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
export default config;
