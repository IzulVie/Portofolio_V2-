/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0B0B0B',
          dark: '#050505',
          surface: '#121212',
          card: '#161618',
          border: '#27272A',
          hover: '#1F1F23'
        },
        accent: {
          DEFAULT: '#C4121A',
          bright: '#E50914',
          glow: '#FF2E2E',
          soft: 'rgba(196, 18, 26, 0.15)',
          dark: '#7D0A0F'
        },
        text: {
          primary: '#FFFFFF',
          muted: '#A1A1AA',
          subtle: '#71717A',
          dark: '#52525B'
        }
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        anton: ['"Anton"', '"Bebas Neue"', 'Impact', 'sans-serif'],
        condensed: ['"Bebas Neue"', '"Anton"', 'Impact', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        display: ['Syne', 'Clash Display', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        'glow-red': '0 0 50px -10px rgba(196, 18, 26, 0.5)',
        'glow-red-lg': '0 0 90px -10px rgba(196, 18, 26, 0.65)',
        'rim-red': '0 0 0 1px rgba(196, 18, 26, 0.35), 0 8px 30px rgba(0, 0, 0, 0.8)'
      }
    },
  },
  plugins: [],
}
