import type { Config } from "tailwindcss";

// Design system "quiet" (Dec 2026): white space, one typeface, near-black text, real footage.
// Color is used for ONE thing only: `signal`, the path of the throwing hand.
const config: Config = {
  content: ["./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}", "./content/**/*.{md,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d1d1f",
        mute: "#6e6e73",
        mist: "#f5f5f7",
        line: "rgba(0,0,0,0.1)",
        signal: "#e8501a",
        night: "#000000",
        // names used by the legal, delete-account and reset-password pages
        background: "#ffffff",
        surface: "#f5f5f7",
        "glass-border": "rgba(0,0,0,0.1)",
        "text-primary": "#1d1d1f",
        "text-secondary": "#515154",
        "text-tertiary": "#6e6e73",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "-apple-system", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "-apple-system", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "monospace"],
      },
      backgroundImage: {
        "gradient-success": "linear-gradient(#1d1d1f, #1d1d1f)",
        "gradient-action": "linear-gradient(#1d1d1f, #1d1d1f)",
        "gradient-history": "linear-gradient(#1d1d1f, #1d1d1f)",
      },
      maxWidth: { site: "68.5rem" },
    },
  },
  plugins: [],
};

export default config;
