/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--background) / <alpha-value>)',
        panel: 'rgb(var(--panel) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-poppins)', 'sans-serif'],
        mono: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 56px rgb(var(--background) / 18%)',
        accent: '0 0 0 1px rgb(var(--accent) / 15%), 0 16px 54px rgb(var(--accent) / 8%)',
      },
      keyframes: {
        enter: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        enter: 'enter .7s cubic-bezier(.2,.75,.2,1) both',
      },
    },
  },
  plugins: [],
}
