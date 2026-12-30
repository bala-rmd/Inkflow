/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'Arial', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#000000',
          slate: '#1f2933',
          soft: '#212121',
          muted: '#555555',
        },
        coral: {
          DEFAULT: '#ff7f7f',
          dark: '#ff5c5c',
          light: '#ffb199',
        },
        surface: {
          DEFAULT: '#ffffff',
          soft: '#f6f7fb',
          alt: '#f5f6fa',
          paper: '#fcfcfc',
        },
        paper: {
          DEFAULT: '#f5efe3',
          dark: '#ebe3d3',
          rule: '#d6cfc2',
        },
        newsprint: {
          DEFAULT: '#1c1917',
          body: '#292524',
          muted: '#57534e',
        },
        crimson: {
          DEFAULT: '#7f1d1d',
          dark: '#5c1414',
        },
      },
      boxShadow: {
        card: '0 10px 30px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 30px 60px rgba(0, 0, 0, 0.15)',
      },
      keyframes: {
        inkReveal: {
          '0%': { filter: 'blur(6px)' },
          '100%': { filter: 'blur(0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        cardFade: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'ink-reveal': 'inkReveal 1s ease 0.3s forwards',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'card-fade': 'cardFade 0.7s ease forwards',
      },
    },
  },
  plugins: [],
};

