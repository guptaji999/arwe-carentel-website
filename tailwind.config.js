/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        asphalt: { 950: '#0E1115', 900: '#14171C', 800: '#1C2027', 700: '#272C35', 600: '#343B47', 400: '#7C8594', 200: '#C9CFD8' },
        sign: { 300: '#FFE07A', 400: '#FFD23F', 500: '#FFC20E', 600: '#E0A800' },
        bav: { 100: '#E3EEF9', 500: '#0B5CAD', 600: '#094A8C' },
        snow: '#F3F5F7',
        line: '#DDE2E8',
      },
      fontFamily: {
        display: ['"Barlow Semi Condensed"', 'system-ui', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
