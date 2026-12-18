/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--background) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        cyan: 'rgb(var(--cyan) / <alpha-value>)',
        blue: 'rgb(var(--blue) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-poppins)', 'sans-serif'],
        mono: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        accent: '0 0 0 1px rgb(var(--cyan) / 15%), 0 16px 40px rgb(var(--cyan) / 8%)',
      },
    },
  },
  plugins: [],
}
