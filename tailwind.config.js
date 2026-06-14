/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
        script: ['var(--font-script)', 'cursive', 'serif'],
      },
      colors: {
        theater: { DEFAULT: '#050505', velvet: '#4a0812' },
        gold: { DEFAULT: '#e8c374', light: '#f5dfa0' },
        cream: { DEFAULT: '#faf6ee' },
        crimson: { DEFAULT: '#701420', light: '#9a2635' },
      },
    },
  },
  plugins: [],
};
