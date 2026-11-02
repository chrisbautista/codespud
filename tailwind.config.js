/**
 * Cobalt theme (WCAG 2.1 AA). Colors are CSS variables defined in
 * src/styles/global.css (:root = light, .dark = dark); change values there.
 *
 * Contrast floors — measured against `paper`:
 *   Light: ink 17.9:1, signal 7.5:1, muted 7.6:1
 *   Dark:  ink 15.7:1, signal 9.2:1, muted 8.5:1
 * `edge` (3.8:1 light, 4.2:1 dark) is for borders and controls only — never text.
 * `divider` is decorative only.
 */

const displayStack = '"Young Serif", Georgia, "Times New Roman", serif'

// Headings use Young Serif, which has a single (400) weight: never let the
// typography plugin ask for a bolder one, or the browser fakes it.
const headings = {}
;["h1", "h2", "h3", "h4"].forEach(h => {
  headings[h] = {
    fontFamily: displayStack,
    fontWeight: "400",
    lineHeight: "1.2",
    letterSpacing: "-0.01em",
    textWrap: "balance",
  }
})

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./gatsby-ssr.js", "./gatsby-browser.js"],
  darkMode: "class",
  theme: {
    // rem breakpoints: they follow the user's browser font-size setting, so a
    // larger default text size switches to the bottom bar earlier.
    screens: {
      sm: "40rem",
      md: "48rem",
      lg: "64rem",
      xl: "80rem",
      "2xl": "96rem",
    },
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        signal: "var(--signal)",
        muted: "var(--muted)",
        tint: "var(--tint)",
        edge: "var(--edge)",
        divider: "var(--divider)",
      },
      fontFamily: {
        // `sans` is the body face. It is Literata (a serif) on purpose, so every
        // un-prefixed text element and Tailwind's preflight pick it up.
        sans: [
          "Literata Variable",
          "Literata",
          "Georgia",
          "Times New Roman",
          "serif",
        ],
        display: ["Young Serif", "Georgia", "Times New Roman", "serif"],
        mono: [
          "JetBrains Mono Variable",
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      maxWidth: {
        measure: "64ch", // post body reading measure
        site: "70rem", // overall content column (header, main, footer)
      },
      // Modular scale, base 1.125rem x 1.25 (matches the prototype tokens).
      fontSize: {
        lede: ["clamp(2.75rem, 1rem + 7vw, 5.15rem)", { lineHeight: "1.04", letterSpacing: "-0.025em" }],
        year: ["clamp(2.2rem, 0.5rem + 5vw, 3.43rem)", { lineHeight: "1" }],
        title: ["1.758rem", { lineHeight: "1.18", letterSpacing: "-0.01em" }],
        dek: ["1.406rem", { lineHeight: "1.5" }],
        h1: ["clamp(2.2rem, 0.5rem + 6vw, 4.29rem)", { lineHeight: "1.12", letterSpacing: "-0.012em" }],
        h2: ["2.197rem", { lineHeight: "1.12", letterSpacing: "-0.012em" }],
      },
      typography: () => ({
        DEFAULT: {
          css: {
            maxWidth: "64ch",
            fontSize: "1.125rem",
            lineHeight: "1.65",
            "--tw-prose-body": "var(--ink)",
            "--tw-prose-headings": "var(--ink)",
            "--tw-prose-lead": "var(--muted)",
            "--tw-prose-links": "var(--signal)",
            "--tw-prose-bold": "var(--ink)",
            "--tw-prose-counters": "var(--muted)",
            "--tw-prose-bullets": "var(--muted)",
            "--tw-prose-hr": "var(--divider)",
            "--tw-prose-quotes": "var(--ink)",
            "--tw-prose-quote-borders": "var(--edge)",
            "--tw-prose-captions": "var(--muted)",
            "--tw-prose-code": "var(--ink)",
            "--tw-prose-pre-code": "var(--ink)",
            "--tw-prose-pre-bg": "transparent",
            "--tw-prose-th-borders": "var(--edge)",
            "--tw-prose-td-borders": "var(--divider)",
            ...headings,
            a: {
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            },
            code: { fontWeight: "500" },
            // gatsby-remark-prismjs owns code block styling (see global.css)
            pre: { backgroundColor: "transparent", padding: "0" },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
}
