import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "oklch(var(--bg-base-ch) / <alpha-value>)",
        foreground: "oklch(var(--text-primary-ch) / <alpha-value>)",
        border: "oklch(var(--border-subtle-ch) / <alpha-value>)",
        card: "oklch(var(--bg-surface-ch) / <alpha-value>)",
        "card-foreground": "oklch(var(--text-primary-ch) / <alpha-value>)",
        muted: "oklch(var(--bg-elevated-ch) / <alpha-value>)",
        "muted-foreground": "oklch(var(--text-secondary-ch) / <alpha-value>)",
        accent: "oklch(var(--accent-primary-ch) / <alpha-value>)",
        "accent-foreground": "var(--accent-foreground)",
        signal: "oklch(var(--accent-signal-ch) / <alpha-value>)",
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        micro: "cubic-bezier(0.2, 0, 0, 1)",
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "accordion-down": "panel-expand 0.2s cubic-bezier(0.2, 0, 0, 1)",
        "accordion-up": "panel-expand 0.2s cubic-bezier(0.2, 0, 0, 1) reverse",
      },
      boxShadow: {
        "glow-sm": "0 0 15px -3px oklch(var(--accent-primary-ch) / 0.22)",
        "glow-md": "0 0 30px -5px oklch(var(--accent-primary-ch) / 0.28)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
