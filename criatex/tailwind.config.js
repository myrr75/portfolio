/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'criatex-purple': '#3B6BFC',
        'criatex-dark': '#0F0F23',
        'criatex-blue': '#3B6BFC',
        'criatex-neon': '#AD67F4',
        'criatex-glow': '#AD67F4',
      },
      fontFamily: {
        'pixel': ['Jersey 15', 'Courier New', 'monospace'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px #3B6BFC' },
          '100%': { boxShadow: '0 0 30px #3B6BFC, 0 0 40px #3B6BFC' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
} 