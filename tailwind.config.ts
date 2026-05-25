import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "lc-bg": "#1a1a1a",
        "lc-bg-secondary": "#262626",
        "lc-bg-tertiary": "#2a2a2a",
        "lc-border": "#3e3e3e",
        "lc-text": "#eff1f6",
        "lc-text-secondary": "#8a8a8a",
        "lc-green": "#2cbb5d",
        "lc-green-bg": "#294436",
        "lc-yellow": "#ffa116",
        "lc-yellow-bg": "#3e3a1f",
        "lc-red": "#ef4743",
        "lc-red-bg": "#472222",
        "lc-blue": "#1a8cff",
        "lc-blue-bg": "#1a2a3a",
      },
    },
  },
  plugins: [],
};
export default config;
