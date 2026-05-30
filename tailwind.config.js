import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#081314',
        teal: {
          500: '#17C3B2',
          600: '#10b59f'
        },
        coral: {
          500: '#FF6B6B',
          600: '#FF4B4B'
        },
        violet: {
          500: '#7C3AED'
        },
        forest: {
          50: '#effaf6',
          100: '#d8f3ea',
          200: '#b3e6d5',
          300: '#84d5bc',
          400: '#52bd9e',
          500: '#2d9d7d',
          600: '#237c62',
          700: '#1f6150',
          800: '#1b4d41',
          900: '#0f2f2a',
        },
        sand: '#f6efe3',
        blush: '#f7d9c2',
        gold: '#d6a24a',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(15, 47, 42, 0.18)',
        soft: '0 16px 40px rgba(8, 19, 20, 0.08)',
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at top left, rgba(255,255,255,0.22), transparent 32%), radial-gradient(circle at 80% 10%, rgba(214,162,74,0.16), transparent 24%), linear-gradient(135deg, #08211d 0%, #11423a 46%, #18463d 100%)',
        'section-glow': 'radial-gradient(circle at top, rgba(45,157,125,0.12), transparent 40%), linear-gradient(180deg, #f8faf9 0%, #ffffff 100%)',
        'colorful-hero': 'linear-gradient(135deg, #17C3B2 0%, #7C3AED 50%, #FF6B6B 100%)',
        'sunrise': 'linear-gradient(90deg, rgba(255,107,107,0.08), rgba(124,58,237,0.06))'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        floaty: 'floaty 7s ease-in-out infinite',
        shimmer: 'shimmer 14s linear infinite',
      },
    },
  },
  plugins: [forms],
};