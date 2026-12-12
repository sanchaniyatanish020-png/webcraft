/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#090909',
          surface: '#111111',
          card: '#171717',
          orange: '#FF6B2C',
          'orange-hover': '#FF7E47',
          glow: 'rgba(255, 107, 44, 0.25)',
          text: '#FFFFFF',
          muted: '#A1A1AA',
          border: 'rgba(255, 255, 255, 0.10)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'orange-glow': '0 0 32px rgba(255, 107, 44, 0.25)',
        'orange-soft': '0 10px 30px -10px rgba(255, 107, 44, 0.35)',
      },
    },
  },
  plugins: [],
};
