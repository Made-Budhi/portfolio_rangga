import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0a08',
          900: '#12100c',
          800: '#1a1712',
          700: '#252017',
          600: '#37301f',
        },
        gold: {
          50: '#faf5e8',
          100: '#f3e5c3',
          200: '#e8d5a3',
          300: '#dcc27f',
          400: '#c9a86a',
          500: '#b18f4f',
          600: '#8f6f3a',
          700: '#6b4f2a',
        },
        cream: '#ece5d8',
        smoke: '#9a917f',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        luxe: '0.28em',
      },
      animation: {
        'marquee-l': 'marquee-l 42s linear infinite',
        'marquee-r': 'marquee-r 48s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
        'pulse-soft': 'pulse-soft 3.2s ease-in-out infinite',
      },
      keyframes: {
        'marquee-l': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-r': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
}
