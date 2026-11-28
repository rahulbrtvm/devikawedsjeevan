/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mandap: {
          950: '#1e0204',
          900: '#2a0305',
          850: '#3b0407',
          800: '#4f070b',
          750: '#5c0606',
          700: '#761214',
          600: '#8d1c18',
          500: '#a82622',
        },
        gold: {
          100: '#fdfaf3',
          200: '#fdf4e4',
          300: '#f6e3c1',
          400: '#ffdfaf',
          500: '#f2c06e',
          600: '#e0a94f',
          700: '#c48d35',
        }
      },
      fontFamily: {
        viaoda: ['"Viaoda Libre"', '"Cormorant Garamond"', 'serif'],
        script: ['"Alex Brush"', '"The Nautigal"', 'cursive'],
        cinzel: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        malayalam: ['"Noto Serif Malayalam"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'mandap-glow': '0 0 35px rgba(242, 192, 110, 0.22)',
        'seal-shadow': '0 10px 25px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.4)',
        'card-elevated': '0 15px 40px -10px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        }
      }
    },
  },
  plugins: [],
}