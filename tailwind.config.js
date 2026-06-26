/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette derived from the BAMBU logo
        bamboo: {
          50: '#f4f9ea',
          100: '#e6f2cf',
          200: '#cfe6a3',
          300: '#b1d56e',
          400: '#94c244',
          500: '#76a826', // primary leaf green
          600: '#5c861b',
          700: '#476619',
          800: '#3a5119',
          900: '#314419',
        },
        bark: {
          50: '#f8f5f0',
          100: '#ece2d4',
          200: '#d8c4ab',
          300: '#c0a07c',
          400: '#ac8259',
          500: '#9c6f4a',
          600: '#85593e',
          700: '#6b4534', // bamboo stalk brown
          800: '#5a3a2e',
          900: '#4e3329',
        },
        cream: {
          50: '#fdfcf8',
          100: '#faf7ef',
          200: '#f5efdf',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
