/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'rgba(var(--background) / <alpha-value>)', 
        surface: 'rgba(var(--surface) / <alpha-value>)',
        primary: {
          DEFAULT: '#3b82f6',  // Blue 500
          glow: '#60a5fa',     // Blue 400
        },
        secondary: {
          DEFAULT: '#10b981',  // Emerald 500
          glow: '#34d399',     // Emerald 400
        },
        accent: {
          DEFAULT: '#8b5cf6',  // Violet 500
        },
        text: {
          main: 'rgba(var(--text-main) / <alpha-value>)',
          muted: 'rgba(var(--text-muted) / <alpha-value>)',
        },
        border: 'rgba(var(--border) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      backgroundImage: {
        'hero-pattern': "var(--hero-pattern)",
        'tech-grid': "var(--tech-grid)",
      }
    },
  },
  plugins: [],
}
