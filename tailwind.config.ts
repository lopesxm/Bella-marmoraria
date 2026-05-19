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
        primary: { DEFAULT: '#1E1C7A', dark: '#151360', light: '#2D2BAB' },
        champagne: '#C7B08A',
        'champagne-light': '#E2CDA8',
        bg: '#F9F8F5',
        'bg-dark': '#EFEDE7',
        ink: '#111118',
        navy: '#0E0D3A',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
