import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0d0d0d",
        panel: "#161616",
        line: "#222222",
        gold: "#c79b2c",
        muted: "#9ca3af"
      },
      boxShadow: {
        glow: "0 0 42px rgba(199, 155, 44, 0.18)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.45)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Inter", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
