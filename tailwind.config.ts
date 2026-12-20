import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted-hsl))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* Existing MIEPS brand tokens (no new hues) */
        ink: "var(--ink)",
        ocean: "var(--ocean)",
        mineral: "var(--mineral)",
        paper: "var(--paper)",
        stone: "var(--stone)",
        gold: "var(--gold)",
        tide: "var(--tide)",
        "brand-primary": "var(--color-primary)",
        "brand-secondary": "var(--color-secondary)",
        "brand-accent": "var(--color-accent)",
        "brand-bg": "var(--color-bg)",
        "brand-surface": "var(--color-surface)",
        "brand-text": "var(--color-text)",
        "brand-muted": "var(--color-muted)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "var(--font-myanmar)", "sans-serif"],
        display: ["var(--font-display)", "var(--font-myanmar)", "sans-serif"],
        editorial: ["var(--font-editorial)", "var(--font-myanmar)", "Georgia", "serif"],
        myanmar: ["var(--font-myanmar)", "sans-serif"],
      },
      boxShadow: {
        "elegant-sm": "0 1px 2px rgb(var(--ink-rgb) / 0.05), 0 4px 12px rgb(var(--ink-rgb) / 0.04)",
        "elegant-md": "0 8px 24px -6px rgb(var(--ink-rgb) / 0.09), 0 2px 6px -1px rgb(var(--ink-rgb) / 0.04)",
        "elegant-lg": "0 20px 50px -15px rgb(var(--ink-rgb) / 0.22), 0 4px 14px -4px rgb(var(--ink-rgb) / 0.08)",
        "glow-teal": "0 0 40px -10px rgb(var(--tide-rgb) / 0.45)",
        "glow-gold": "0 0 36px -10px rgb(var(--gold-rgb) / 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
