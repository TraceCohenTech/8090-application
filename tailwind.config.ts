import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0A0A0A",
          dark: "#111111",
          carbon: "#1A1A1A",
          steel: "#2A2A2A",
          slate: "#6B7280",
          silver: "#9CA3AF",
          light: "#F5F5F5",
          white: "#FAFAFA",
          blue: "#3B82F6",
          cyan: "#06B6D4",
          green: "#10B981",
          amber: "#F59E0B",
          border: "#E5E7EB",
          "border-dark": "#2A2A2A",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        editorial: ["Newsreader", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
