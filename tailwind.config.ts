import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        asphalt: '#0A2A43',
        steel: '#0F3555',
        steellight: '#164876',
        concrete: '#F4F7F9',
        amber: {
          DEFAULT: '#14B8A6',
          dim: '#0D9488',
        },
        signal: '#2DD4BF',
        ash: '#8FA3B8',
        smoke: '#F2F6F8',
      },
      fontFamily: {
        display: ['"Oswald"', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'hazard-stripe':
          'repeating-linear-gradient(135deg, #14B8A6 0px, #14B8A6 22px, #0A2A43 22px, #0A2A43 44px)',
      },
      boxShadow: {
        island: '0 10px 40px -12px rgba(0,0,0,0.55)',
      },
    },
  },
  plugins: [],
} satisfies Config
