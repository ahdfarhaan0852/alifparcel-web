/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f9ff',
          100: '#e0f0ff',
          200: '#bae0ff',
          300: '#7cc8ff',
          400: '#38abff',
          500: '#0071e3', // Focus Blue
          600: '#0066cc', // Action Blue
          700: '#0052a3',
          800: '#003d7a',
          900: '#002952',
          950: '#001429',
        },
        apple: {
          canvas: '#ffffff',
          parchment: '#f5f5f7',
          pearl: '#fafafc',
          tile1: '#272729',
          tile2: '#2a2a2c',
          tile3: '#252527',
          black: '#000000',
          ink: '#1d1d1f',
          divider: '#f0f0f0',
          hairline: '#e0e0e0',
          linkondark: '#2997ff',
        },
      },
      animation: {
        'fade-out': 'fadeOut 0.8s ease-in-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(1.05)', pointerEvents: 'none' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
