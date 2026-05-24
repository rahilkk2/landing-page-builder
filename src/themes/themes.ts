import type { ThemeConfig, ThemeName } from "@/types/builder";

export const themes: Record<ThemeName, ThemeConfig> = {
  "dark-premium": {
    name: "dark-premium",
    label: "Dark Premium",
    colors: {
      background: "#0d0d0d",
      surface: "#161616",
      text: "#ffffff",
      muted: "#9ca3af",
      accent: "#c79b2c",
      border: "#222222"
    },
    button: "bg-[#c79b2c] text-black hover:bg-[#dcb44c]",
    fontPair: "Inter / Manrope"
  },
  "luxury-cream": {
    name: "luxury-cream",
    label: "Luxury Cream",
    colors: {
      background: "#f7f0df",
      surface: "#fffaf0",
      text: "#171411",
      muted: "#776c5c",
      accent: "#9b6d22",
      border: "#e7dcc8"
    },
    button: "bg-[#171411] text-white hover:bg-[#2c251d]",
    fontPair: "Cormorant / Inter"
  },
  "modern-saas": {
    name: "modern-saas",
    label: "Modern SaaS",
    colors: {
      background: "#f6f8fb",
      surface: "#ffffff",
      text: "#111827",
      muted: "#667085",
      accent: "#2563eb",
      border: "#e5e7eb"
    },
    button: "bg-blue-600 text-white hover:bg-blue-500",
    fontPair: "Inter / Inter"
  },
  "minimal-monochrome": {
    name: "minimal-monochrome",
    label: "Minimal Mono",
    colors: {
      background: "#ffffff",
      surface: "#f4f4f5",
      text: "#09090b",
      muted: "#71717a",
      accent: "#18181b",
      border: "#e4e4e7"
    },
    button: "bg-zinc-950 text-white hover:bg-zinc-700",
    fontPair: "Geist / Inter"
  }
};

export const themeList = Object.values(themes);
