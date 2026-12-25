import type { Config } from "tailwindcss";

// The pages are styled in src/index.css. Tailwind is here for its reset and for the few pages that
// still use its class names: Privacy, Terms and Admin.
const color = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1280px" } },
    extend: {
      fontFamily: {
        display: ["Archivo", "Arial", "sans-serif"],
        body: ["Instrument Sans", "Arial", "sans-serif"],
        mono: ["Instrument Sans", "Arial", "sans-serif"], // no monospace labels on this site
      },
      colors: {
        carbon: { DEFAULT: color("carbon"), 2: color("carbon-2"), 3: color("carbon-3") },
        bone: { DEFAULT: color("bone"), dim: color("bone-dim") },
        ember: { DEFAULT: color("ember"), bright: color("ember-bright") },
        leaf: color("leaf"),
        // The names those three pages use
        background: color("carbon"),
        foreground: color("bone"),
        card: color("carbon-2"),
        border: "hsl(var(--bone) / 0.16)",
        secondary: color("carbon-3"),
        muted: { DEFAULT: color("carbon-3"), foreground: color("bone-dim") },
        primary: { DEFAULT: color("ember"), foreground: color("carbon") },
        "gradient-orange": color("ember"),
        destructive: "hsl(0 84% 68% / <alpha-value>)",
      },
    },
  },
} satisfies Config;
