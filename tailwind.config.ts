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
        ink: "#07111F",
        ocean: "#0E2238",
        mineral: "#216A78",
        paper: "#F4F7F6",
        stone: "#D6E1E3",
        gold: "#D6B36E",
        tide: "#4DC4B8",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        editorial: ["var(--font-editorial)", "serif"],
      },
      boxShadow: {
        "elegant-sm": "0 1px 2px rgba(7, 17, 31, 0.05), 0 4px 12px rgba(7, 17, 31, 0.04)",
        "elegant-md": "0 8px 24px -6px rgba(7, 17, 31, 0.09), 0 2px 6px -1px rgba(7, 17, 31, 0.04)",
        "elegant-lg": "0 20px 50px -15px rgba(7, 17, 31, 0.22), 0 4px 14px -4px rgba(7, 17, 31, 0.08)",
        "glow-teal": "0 0 40px -10px rgba(77, 196, 184, 0.45)",
        "glow-gold": "0 0 36px -10px rgba(214, 179, 110, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
