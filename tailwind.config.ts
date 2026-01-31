import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm orange palette
        warm: {
          50: '#fffaf5',
          100: '#fff4e6',
          200: '#ffe8cc',
          300: '#ffd9a8',
          400: '#ffc478',
          500: '#ffad4a',
          600: '#f59623',
          700: '#d97b0d',
          800: '#b35f09',
          900: '#8c4a08',
        },
        // Soft cream backgrounds
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf3e8',
          300: '#f5e9d8',
          400: '#eddcc4',
        },
        // Deep accent colors
        accent: {
          teal: '#0d7377',
          coral: '#ff6b6b',
          mint: '#4ecdc4',
          purple: '#7c3aed',
        },
        // Neutral tones
        neutral: {
          900: '#1a1a1a',
          800: '#2d2d2d',
          700: '#404040',
          600: '#525252',
          500: '#737373',
          400: '#a3a3a3',
          300: '#d4d4d4',
          200: '#e5e5e5',
          100: '#f5f5f5',
        },
      },
      fontFamily: {
        display: ['Clash Display', 'system-ui', 'sans-serif'],
        body: ['Satoshi', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 173, 74, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 173, 74, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
