import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#e1bb37',
          dark: '#d4a017',
          light: '#f0d56b',
        },
        olive: {
          DEFAULT: '#5f5840',
          dark: '#43402f',
        },
        charcoal: {
          DEFAULT: '#1a1a1a',
          light: '#2b2b2b',
        },
        // Home redesign tokens (Nov 2026). One accent (brand gold), neutral greys.
        ink: {
          DEFAULT: '#121417',
          soft: '#1c1f24',
          muted: '#5b6068',
        },
        paper: '#f4f4f1',
        line: '#e3e3de',
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        // Inner pages used Oswald capitals; they now share the home's Geist.
        display: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        geist: ['var(--font-geist)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Shape system for the home: cards and images 20px, buttons pill.
        card: '20px',
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(0,0,0,0.25)',
        gold: '0 10px 30px -8px rgba(225,187,55,0.45)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
