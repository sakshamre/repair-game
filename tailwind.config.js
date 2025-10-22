/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        cyber: ['Outfit', 'sans-serif'],
      },
      colors: {
        'background': '#0f0f1a',
        'primary': '#00FFFF',
        'accent': '#FF00FF',
        'accent-2': '#6D28D9',
        'surface': '#181820',
        'text-primary': '#E5E7EB',
        'text-secondary': '#9CA3AF',
        // Legacy cyber colors for backward compatibility
        'cyber-bg': '#0f0f1a',
        'cyber-primary': '#00FFFF',
        'cyber-accent': '#FF00FF',
        'cyber-accent-2': '#6D28D9',
        'cyber-text': '#E5E7EB',
        'cyber-text-muted': '#9CA3AF',
        'cyber-border': '#374151',
      },
      boxShadow: {
        'glow-cyan': '0 0 15px 5px rgba(0, 255, 255, 0.2)',
        'glow-magenta': '0 0 15px 5px rgba(255, 0, 255, 0.2)',
        'glow-purple': '0 0 15px 5px rgba(109, 40, 217, 0.3)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
        'ping-slow': {
          '75%, 100%': {
            transform: 'scale(2)',
            opacity: '0'
          }
        },
        // Legacy animations
        'neon-pulse': {
          '0%': { 
            boxShadow: '0 0 5px #00FFFF, 0 0 10px #00FFFF, 0 0 15px #00FFFF',
            textShadow: '0 0 5px #00FFFF, 0 0 10px #00FFFF'
          },
          '100%': { 
            boxShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF, 0 0 30px #00FFFF',
            textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF'
          },
        },
        'neon-glow': {
          '0%': { 
            boxShadow: '0 0 5px #FF00FF, 0 0 10px #FF00FF',
            textShadow: '0 0 5px #FF00FF, 0 0 10px #FF00FF'
          },
          '100%': { 
            boxShadow: '0 0 10px #FF00FF, 0 0 20px #FF00FF, 0 0 30px #FF00FF',
            textShadow: '0 0 10px #FF00FF, 0 0 20px #FF00FF'
          },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'pulse-glow': 'pulse-glow 3s infinite ease-in-out',
        'ping-slow': 'ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        // Legacy animations
        'neon-pulse': 'neon-pulse 2s ease-in-out infinite alternate',
        'neon-glow': 'neon-glow 1.5s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
