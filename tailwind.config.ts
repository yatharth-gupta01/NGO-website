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
        brand: {
          base: "#FFFFFF",
          "mint-wash": "#ECFDF5",
          "mint-glow": "#D1FAE5",
          "sage-tint": "#F2FBF7",
          "warm-tint": "#FFFBF5",
          "ink-primary": "#0B3B24",
          "ink-dark": "#0F291E",
          "ink-body": "#374151",
          "ink-muted": "#6B7280",
          mint: "#34D399",
          emerald: "#10B981",
          forest: "#15803D",
          warm: "#EA7A2E",
          "border-subtle": "#E5E7EB",
          "border-mint": "#A7F3D0",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      borderRadius: {
        nav: "0.875rem",
        btn: "0.625rem",
        card: "1rem",
        frame: "1.5rem",
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(11, 59, 36, 0.06)",
        "card-hover": "0 14px 36px -8px rgba(11, 59, 36, 0.12)",
        "cta-mint": "0 8px 20px -4px rgba(52, 211, 153, 0.40)",
        nav: "0 4px 20px -2px rgba(11, 59, 36, 0.05)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.45, 0, 0.55, 1)",
      },
      transitionDuration: {
        fast: "200ms",
        base: "450ms",
        slow: "800ms",
      },
    },
  },
  plugins: [],
};

export default config;
