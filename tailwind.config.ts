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
        // Sophisticated Funky Palette:
        // Espresso brown (#1E1611, #17110D), Warm Beige (#F5EBE0, #E8D5C4), Lighter Burgundy (#B23A5B, #D45476)
        background: "#DCC9AE",
        foreground: "#2B1E16",
        card: {
          DEFAULT: "#4E3F33", // box brown
          hover: "#463d33",
          subtle: "#302922",
        },
        surface: {
          DEFAULT: "#17110D",
          dark: "#1E1611",
          grey: "#2A201A",
          beige: "#F5EBE0",
          burgundy: "#B23A5B",
        },
        primary: {
          DEFAULT: "#B23A5B", // Lighter Burgundy
          light: "#D45476",   // Electric Berry Rose
          dark: "#83223C",    // Rich Wine Burgundy
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#E8D5C4", // Warm Beige
          light: "#FAF5EE",   // Cream
          dark: "#C9B39F",    // Muted Sand
          foreground: "#1E1611",
        },
        darkbeige: {
          DEFAULT: "#4E3F33", // box brown
          card: "#362f26",
          hover: "#463d33",
          border: "#54473b",
          light: "#4e4337",
        },
        beige: {
          DEFAULT: "#F5EBE0",
          light: "#FAF5EE",
          dark: "#D8C3B0",
          muted: "#C4B4A5",
        },
        burgundy: {
          darkest: "#4A0E17", // Deep Wine / Oxblood (darkest)
          dark: "#7A172B",    // Rich Wine Crimson
          DEFAULT: "#B23A5B", // Signature Electric Burgundy
          medium: "#9B2242",  // Classic Crimson Wine
          light: "#D45476",   // Electric Berry Rose
          lightest: "#F28EA9",// Soft Light Rose Burgundy
          pale: "#FBD5DF",    // Pale Silk Rose
          subtle: "rgba(178, 58, 91, 0.15)",
          glow: "rgba(212, 84, 118, 0.35)",
        },
        darkgrey: {
          DEFAULT: "#17110D",
          dark: "#1E1611",
          light: "#2A201A",
          border: "#3A2D24",
        },
        muted: {
          DEFAULT: "#CFC1B1",
          foreground: "#BEAE9C",
          dark: "#2A201A",
        },
        border: {
          DEFAULT: "rgba(245, 235, 224, 0.12)",
          subtle: "rgba(245, 235, 224, 0.06)",
          highlight: "rgba(178, 58, 91, 0.5)",
        },
      },
      fontFamily: {
        heading: ["var(--font-sans)", "sans-serif"],
        poster: ["var(--font-poster)", "var(--font-sans)", "sans-serif"],
        story: ["var(--font-story)", "Georgia", "serif"],
        gallery: ["var(--font-gallery)", "var(--font-sans)", "sans-serif"],
        editorial: ["var(--font-editorial)", "Georgia", "serif"],
        sign: ["var(--font-sign)", "var(--font-sans)", "sans-serif"],
        marker: ["var(--font-marker)", "cursive"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 50px -10px rgba(178, 58, 91, 0.45)",
        "glow-warm": "0 0 40px -10px rgba(245, 235, 224, 0.25)",
        "glow-burgundy": "0 0 40px -10px rgba(178, 58, 91, 0.4)",
        glass: "0 8px 32px 0 rgba(14, 9, 6, 0.75)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "radial-highlight":
          "radial-gradient(circle at 50% 0%, rgba(178, 58, 91, 0.22) 0%, transparent 70%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
