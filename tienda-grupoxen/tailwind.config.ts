import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        marca: {
          50: '#eef4ff',
          100: '#dbe6ff',
          200: '#bed2ff',
          300: '#92b4ff',
          400: '#5e8bfc',
          500: '#3863f3',
          600: '#2144d8',
          700: '#1b35ae',
          800: '#1b2f8a',
          900: '#1c2d6e',
          950: '#141d44',
        },
        acento: {
          400: '#ffb534',
          500: '#f59300',
          600: '#c97100',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
