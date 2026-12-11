/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cherry: {
          50: '#fdf2f4',
          100: '#fbe6ea',
          200: '#f7cdd6',
          300: '#f1a5b5',
          400: '#e56b84',
          500: '#c41b39',
          DEFAULT: '#B5122B', // Main Cherry red
          600: '#B5122B',
          700: '#940c21',
          800: '#7A1025',     // Deep cherry
          900: '#5c0d1c',
          950: '#38040d',
        },
        pink: {
          romantic: '#FA89A8', // Tuned for a sweet, vibrant romantic pink
          pop: '#FF5E8E',      // Adds that lovely pop
          glow: '#FFA8BF',
          blush: '#FFF0F6',
          soft: '#FDE2EB',
        },
        cream: {
          DEFAULT: '#FFF9F6',
          light: '#FFFCFA',
          paper: '#FDFBF7',
        },
        rosegold: {
          DEFAULT: '#D4AF37',
          light: '#F3E5D8',
          accent: '#E0A899',
          border: '#E8C3B9',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        cursive: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'romantic': '0 10px 30px -5px rgba(181, 18, 43, 0.18)',
        'romantic-lg': '0 20px 45px -8px rgba(181, 18, 43, 0.28)',
        'glow': '0 0 25px rgba(255, 94, 142, 0.55)',
        'glow-cherry': '0 0 35px rgba(181, 18, 43, 0.5)',
        'glow-pop': '0 0 30px rgba(255, 94, 142, 0.45)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'candle-flicker': 'candleFlicker 1.5s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(12px) rotate(-3deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        candleFlicker: {
          '0%': { transform: 'scale(1) skewX(-1deg)', opacity: '0.95' },
          '50%': { transform: 'scale(1.08, 0.95) skewX(2deg)', opacity: '1' },
          '100%': { transform: 'scale(0.96, 1.04) skewX(-2deg)', opacity: '0.88' },
        }
      }
    },
  },
  plugins: [],
}
