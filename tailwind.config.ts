import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: {
          DEFAULT: "var(--accent)",
          text: "var(--accent-text)",
          display: "var(--accent)",
          term: "var(--accent-term)",
          soft: "var(--accent-soft)",
        },
        term: {
          DEFAULT: "var(--term-bg)",
          fg: "var(--term-fg)",
          line: "var(--term-line)",
          muted: "var(--term-muted)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        wrap: "1216px",
        prose: "70ch",
        figure: "920px",
      },
    },
  },
  plugins: [],
};

export default config;
