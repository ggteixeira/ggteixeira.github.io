import defaultTheme from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Solarized; values switch per theme via CSS variables in global.css
        paper: "rgb(var(--paper) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          strong: "rgb(var(--ink-strong) / <alpha-value>)",
        },
        muted: "rgb(var(--muted) / <alpha-value>)",
        link: "rgb(var(--link) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
      },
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
      rotate: {
        45: "45deg",
        135: "135deg",
        225: "225deg",
        315: "315deg",
      },
      animation: {
        twinkle: "twinkle 2s ease-in-out forwards",
        meteor: "meteor 3s ease-in-out forwards",
      },
      keyframes: {
        twinkle: {
          "0%": {
            opacity: 0,
            transform: "rotate(0deg)",
          },
          "50%": {
            opacity: 1,
            transform: "rotate(180deg)",
          },
          "100%": {
            opacity: 0,
            transform: "rotate(360deg)",
          },
        },
        meteor: {
          "0%": {
            opacity: 0,
            transform: "translateY(200%)",
          },
          "50%": {
            opacity: 1,
          },
          "100%": {
            opacity: 0,
            transform: "translateY(0)",
          },
        },
      },
    },
  },
  plugins: [typography],
};
