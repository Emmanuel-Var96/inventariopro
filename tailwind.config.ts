import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(214 24% 84%)",
        input: "hsl(210 20% 92%)",
        ring: "hsl(215 88% 44%)",
        background: "hsl(210 25% 97%)",
        foreground: "hsl(222 52% 10%)",
        surface: {
          DEFAULT: "hsl(210 20% 99%)",
          subtle: "hsl(210 22% 96%)",
        },
        panel: {
          DEFAULT: "hsl(221 56% 15%)",
          foreground: "hsl(210 40% 96%)",
          muted: "hsl(217 22% 72%)",
          accent: "hsl(214 78% 58%)",
          border: "hsla(214, 32%, 60%, 0.18)",
        },
        primary: {
          DEFAULT: "hsl(217 91% 38%)",
          foreground: "hsl(0 0% 100%)",
        },
        secondary: {
          DEFAULT: "hsl(210 24% 93%)",
          foreground: "hsl(222 52% 10%)",
        },
        muted: {
          DEFAULT: "hsl(210 24% 94%)",
          foreground: "hsl(215 20% 35%)",
        },
        accent: {
          DEFAULT: "hsl(210 24% 93%)",
          foreground: "hsl(222 52% 10%)",
        },
        card: {
          DEFAULT: "hsl(0 0% 100%)",
          foreground: "hsl(222 52% 10%)",
        },
        destructive: {
          DEFAULT: "hsl(0 84% 60%)",
          foreground: "hsl(0 0% 100%)",
        },
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        soft: "0 10px 28px -18px rgba(15, 23, 42, 0.24)",
        card: "0 10px 24px -16px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(59,130,246,0.10), transparent 36%), linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        "hero-grid": "auto, 40px 40px, 40px 40px",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
} satisfies Config;
