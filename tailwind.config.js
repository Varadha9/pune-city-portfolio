/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gta-pink': '#ff137d',
        'gta-pink-hover': '#ff3d95',
        'gta-orange': '#ff7a00',
        'gta-amber': '#ff9f1c',
        'gta-cyan': '#00e5ff',
        'gta-purple': '#6b11ff',
        'gta-dark': '#0b0813',
        'gta-dark-card': '#140f22',
        'gta-dark-border': '#2a1e45',
        'gta-gold': '#ffbe3b',
        'gta-green': '#00ff88',
      },
      fontFamily: {
        'display': ['"Montserrat"', '"Impact"', 'system-ui', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
        'sans': ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon-pink': '0 0 25px rgba(255, 19, 125, 0.55), 0 0 50px rgba(255, 19, 125, 0.2)',
        'neon-cyan': '0 0 25px rgba(0, 229, 255, 0.55), 0 0 50px rgba(0, 229, 255, 0.2)',
        'neon-orange': '0 0 25px rgba(255, 122, 0, 0.45)',
        'neon-green': '0 0 25px rgba(0, 255, 136, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { textShadow: '0 0 10px #ff137d, 0 0 20px #ff137d' },
          '100%': { textShadow: '0 0 20px #ff7a00, 0 0 35px #ff7a00' },
        }
      }
    },
  },
  plugins: [],
}
