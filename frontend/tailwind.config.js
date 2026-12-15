/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          magenta: '#C32B9B',
          purple: '#7928B5',
          blue: '#4059D8',
          cyan: '#20BCE0',
          navy: '#151B35',
          white: '#FFFFFF',
          surface: '#F7F8FD',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 36px -10px rgba(21, 27, 53, 0.08), 0 4px 14px -4px rgba(121, 40, 181, 0.06)',
        glow: '0 18px 45px -12px rgba(64, 89, 216, 0.28)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
