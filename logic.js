/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./*.{html,js}"], // Scans your HTML and JS files
    theme: {
      extend: {
        fontFamily: {
          // Adds 'Manrope' as a custom font
          sans: ['Manrope', 'sans-serif'],
        },
        colors: {
          'brand-orange': '#FF8A00',
          'brand-pink': '#E52E71',
          'dark-bg': '#0D0D0D',
          'light-gray': '#A0A0A0',
        },
      },
    },
    plugins: [],
  }