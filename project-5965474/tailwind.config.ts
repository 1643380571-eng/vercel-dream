
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans SC"', 'sans-serif'],
        noto: ['"Noto Sans SC"', 'sans-serif'],
      },
      colors: {
        primary: '#FF6B9D',
        secondary: '#FFA07A',
        accent: '#FFD93D',
        purple: '#C77DFF',
        blue: '#4CC9F0',
      },
    },
  },
  plugins: [],
} satisfies Config;
