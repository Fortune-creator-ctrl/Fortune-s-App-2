import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ["Playfair Display", "Georgia", "serif"],
        dm: ["DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        navy: "#1D3557",
      },
    },
  },
  plugins: [],
};
export default config;
