/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-main': '#04040a',
        'surface-subtle': 'rgba(24, 24, 27, 0.4)',
        'surface-elevated': 'rgba(39, 39, 42, 0.6)',
        'surface-hover': 'rgba(63, 63, 70, 0.8)',
        'brand-primary': '#5E6AD2',
        'brand-secondary': '#8C98F2',
        'brand-accent': '#7C3AED',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
