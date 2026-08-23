/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        bg: '#0B0F1A',
        surface: '#141829',
        elevated: '#1A2035',
        border: '#1E2640',
        primary: '#5B8DEF',
        ai: '#A78BFA',
        'text-primary': '#F1F5FF',
        'text-secondary': '#8892B0',
      },
    },
  },
  plugins: [],
}
