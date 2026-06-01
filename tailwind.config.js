/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050608',
        surface: '#0a0b10',
        primary: '#6f42c1',
        'primary-light': '#8b5cf6',
        gold: '#a68b5b',
        'gold-light': '#c9a96e',
        'text-primary': '#f0ede8',
        'text-secondary': '#8a8a93',
        'text-muted': '#4a4a52',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

