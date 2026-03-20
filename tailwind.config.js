/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050810',
        surface: '#0A0F1E',
        primary: '#00E5FF',
        accent: '#FF2D55',
        'text-main': '#E8EDF8',
        muted: '#5A6480',
        border: 'rgba(0,229,255,0.12)',
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'sans-serif'],
        jetbrains: ['"JetBrains Mono"', 'monospace'],
        syne: ['Syne', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        scrollLine: {
          to: { left: '200%' },
        },
        spinShape: {
          to: { transform: 'rotate(405deg)' },
        },
      },
      animation: {
        'fadeUp-03': 'fadeUp .8s forwards .3s',
        'fadeUp-05': 'fadeUp .8s forwards .5s',
        'fadeUp-07': 'fadeUp .8s forwards .7s',
        'fadeUp-09': 'fadeUp .8s forwards .9s',
        'fadeUp-11': 'fadeUp .8s forwards 1.1s',
        'scroll-line': 'scrollLine 2s infinite',
        'spin-shape-slow': 'spinShape 8s linear infinite',
        'spin-shape-fast': 'spinShape 5s linear infinite reverse',
      },
    },
  },
  plugins: [],
}
