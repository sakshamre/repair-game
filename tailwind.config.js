/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cyber-bg': '#0f0f1a',
        'cyber-primary': '#00FFFF',
        'cyber-accent': '#FF00FF',
        'cyber-accent-2': '#6D28D9',
        'cyber-text': '#E5E7EB',
        'cyber-text-muted': '#9CA3AF',
        'cyber-border': '#374151',
      },
      fontFamily: {
        'cyber': ['Outfit', 'Rubik', 'sans-serif'],
      },
      animation: {
        'neon-pulse': 'neon-pulse 2s ease-in-out infinite alternate',
        'neon-glow': 'neon-glow 1.5s ease-in-out infinite alternate',
      },
      keyframes: {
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
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
