import defaultTheme from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    // The ONLY colours available. Tailwind's default palette is replaced on
    // purpose: change the theme in src/styles/global.css (CSS variables).
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      // Solarized; values switch per theme via CSS variables in global.css
      paper: "rgb(var(--paper) / <alpha-value>)",
      surface: {
        DEFAULT: "rgb(var(--surface) / <alpha-value>)",
        strong: "rgb(var(--surface-strong) / <alpha-value>)",
      },
      line: "rgb(var(--line) / <alpha-value>)",
      ink: {
        DEFAULT: "rgb(var(--ink) / <alpha-value>)",
        strong: "rgb(var(--ink-strong) / <alpha-value>)",
      },
      muted: "rgb(var(--muted) / <alpha-value>)",
      link: "rgb(var(--link) / <alpha-value>)",
      accent: "rgb(var(--accent) / <alpha-value>)",
      // Code blocks are dark in both themes
      "code-fg": "#ffffff",
      // GitHub status indicator
      status: {
        ok: "#22c55e",
        minor: "#facc15",
        major: "#f97316",
        critical: "#ef4444",
      },
    },
    // Solid border tokens; plain `border` uses DEFAULT via preflight
    borderColor: ({ theme }) => ({
      ...theme("colors"),
      DEFAULT: "rgb(var(--border) / <alpha-value>)",
      subtle: "rgb(var(--border-subtle) / <alpha-value>)",
      strong: "rgb(var(--border-strong) / <alpha-value>)",
    }),
    extend: {
      fontFamily: {
        sans: ["Atkinson", ...defaultTheme.fontFamily.sans],
      },
      typography: () => ({
        DEFAULT: {
          css: {
            maxWidth: "full",
            // Prose colours follow the theme tokens (light and dark)
            "--tw-prose-body": "rgb(var(--ink))",
            "--tw-prose-headings": "rgb(var(--ink-strong))",
            "--tw-prose-lead": "rgb(var(--ink))",
            "--tw-prose-links": "rgb(var(--link))",
            "--tw-prose-bold": "rgb(var(--ink-strong))",
            "--tw-prose-counters": "rgb(var(--muted))",
            "--tw-prose-bullets": "rgb(var(--line))",
            "--tw-prose-hr": "rgb(var(--surface))",
            "--tw-prose-quotes": "rgb(var(--ink-strong))",
            "--tw-prose-quote-borders": "rgb(var(--line))",
            "--tw-prose-captions": "rgb(var(--muted))",
            "--tw-prose-kbd": "rgb(var(--ink-strong))",
            "--tw-prose-code": "rgb(var(--ink-strong))",
            "--tw-prose-th-borders": "rgb(var(--line))",
            "--tw-prose-td-borders": "rgb(var(--surface))",
            code: {
              backgroundColor: "rgb(var(--surface))",
              padding: "0.15em 0.35em",
              borderRadius: "0.25rem",
              fontWeight: "400",
            },

            "code::before": { content: '""' },
            "code::after": { content: '""' },
          },
        },
      }),
    },
  },
  plugins: [typography],
};
