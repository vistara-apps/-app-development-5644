/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(215, 25%, 10%)',
        surface: 'hsl(215, 25%, 15%)',
        primary: 'hsl(220, 80%, 50%)',
        accent: 'hsl(180, 70%, 45%)',
        red: 'hsl(0, 70%, 40%)',
        green: 'hsl(120, 70%, 40%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'screen': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(215, 25%, 10%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.2, 0.8, 0.2, 1.0)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}