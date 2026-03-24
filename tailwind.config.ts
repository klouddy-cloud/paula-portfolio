import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        cream: '#FAF7F2',
        blush: '#F2D4CC',
        rose: '#D4919A',
        wine: '#6B2737',
        charcoal: '#2D2926',
      },
    },
  },
  plugins: [],
};
export default config;
