/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand orange — CTAs, highlights, active states.
        brand: {
          50: '#FFF6ED',
          100: '#FFE9D5',
          200: '#FED0AA',
          300: '#FDB174',
          400: '#FB8C3C',
          500: '#F26F16',
          600: '#E35A0B',
          700: '#BC420C',
          800: '#953511',
          900: '#782E11',
        },
        // Deep green — trust, secondary surfaces, price accents.
        forest: {
          50: '#EDFAF3',
          100: '#D3F2E1',
          200: '#A9E4C6',
          300: '#74CFA4',
          400: '#40B27F',
          500: '#1D9663',
          600: '#10784F',
          700: '#0C5F41',
          800: '#0B4B35',
          900: '#0A3E2D',
        },
        // Logo navy — the blue half of the SKKU mark. Pairs with forest in the
        // monogram gradient.
        royal: {
          50: '#EFF5FF',
          100: '#DBE8FE',
          200: '#BFD6FE',
          300: '#93BAFD',
          400: '#6095F9',
          500: '#3B70F0',
          600: '#2452DE',
          700: '#1C3FBC',
          800: '#1B379A',
          900: '#17307A',
          950: '#101F4D',
        },
        // Neutral text + dark sections.
        ink: {
          50: '#F6F7F9',
          100: '#ECEEF2',
          200: '#D5D9E2',
          300: '#B0B8C7',
          400: '#8591A5',
          500: '#66748B',
          600: '#515D72',
          700: '#424B5C',
          800: '#39404E',
          900: '#141A24',
          950: '#0B0F16',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 26, 36, 0.04), 0 8px 24px -12px rgba(20, 26, 36, 0.12)',
        lift: '0 12px 40px -12px rgba(20, 26, 36, 0.28)',
        glow: '0 10px 30px -10px rgba(242, 111, 22, 0.55)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'ken-burns': {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.12)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.8s ease-out both',
        'ken-burns': 'ken-burns 12s ease-out both',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
