/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50:  '#FBF7F0',
          100: '#F6EFE2',
          200: '#EFE3CC',
        },
        chocolate: {
          400: '#8C5A3A',
          500: '#6B3F25',
          600: '#4E2C19',
          700: '#3A1F12',
          800: '#2A170C',
          900: '#1B0E07',
        },
        gold: {
          300: '#E8C887',
          400: '#D4AF6A',
          500: '#C39A4D',
          600: '#A07A33',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"Inter"', 'system-ui', 'sans-serif'],
        arabic:['"Amiri"', 'serif'],
      },
      boxShadow: {
        'gold':  '0 10px 30px -10px rgba(195, 154, 77, 0.45)',
        'soft':  '0 20px 45px -20px rgba(74, 44, 25, 0.35)',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0.08 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up':  'fade-up 0.8s ease-out forwards',
        'float':    'float 6s ease-in-out infinite',
        'shimmer':  'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
