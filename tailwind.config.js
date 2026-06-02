/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "rgb(var(--pf-bg-rgb) / <alpha-value>)",
          surface: "rgb(var(--pf-surface-rgb) / <alpha-value>)",
          raised: "rgb(var(--pf-surface-hi-rgb) / <alpha-value>)",
          border: "rgb(var(--pf-border-rgb) / <alpha-value>)",
          "border-gold": "rgb(var(--pf-border-gold-rgb) / <alpha-value>)",
          text: "rgb(var(--pf-text-rgb) / <alpha-value>)",
          "text-dim": "rgb(var(--pf-text-dim-rgb) / <alpha-value>)",
          muted: "rgb(var(--pf-muted-rgb) / <alpha-value>)",
          heading: "rgb(var(--pf-heading-rgb) / <alpha-value>)",
          link: "rgb(var(--pf-link-rgb) / <alpha-value>)",
          "link-hover": "rgb(var(--pf-link-hover-rgb) / <alpha-value>)",
          action: "rgb(var(--pf-action-rgb) / <alpha-value>)",
          "action-hover": "rgb(var(--pf-action-hover-rgb) / <alpha-value>)",
          "action-text": "rgb(var(--pf-action-text-rgb) / <alpha-value>)",
          gold: "rgb(var(--pf-gold-rgb) / <alpha-value>)",
          crimson: "rgb(var(--pf-crimson-rgb) / <alpha-value>)",
          ivory: "rgb(var(--pf-ivory-rgb) / <alpha-value>)",
          charcoal: "rgb(var(--pf-charcoal-rgb) / <alpha-value>)",
          codex: {
            paper: "rgb(var(--pf-codex-paper-rgb) / <alpha-value>)",
            ink: "rgb(var(--pf-codex-ink-rgb) / <alpha-value>)",
            gold: "rgb(var(--pf-codex-gold-rgb) / <alpha-value>)",
            crimson: "rgb(var(--pf-codex-crimson-rgb) / <alpha-value>)",
          },
        },
      },
      fontFamily: {
        display: ["Cinzel", "Trajan Pro", "Georgia", "serif"],
        editorial: ["Cormorant Garamond", "EB Garamond", "Garamond", "serif"],
        ui: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
  darkMode: 'class', // Optional: if you want dark mode support
}
