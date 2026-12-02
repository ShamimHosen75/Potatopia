/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { red: '#D91620', gold: '#FFC928', orange: '#FF791C', cream: '#FFF0D2' },
        ink: '#181512',
        paper: '#F5F1E8',
        line: '#DDD7CB',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"Space Grotesk"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
