/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1D3A',
          deep: '#071428',
          light: '#122A4E',
        },
        cream: {
          DEFAULT: '#E8DCC8',
          light: '#F2EBDF',
          dim: '#C4B9A5',
        },
        gold: {
          DEFAULT: '#C9A96E',
          light: '#DFC59A',
        },
        white: '#FAFAF7',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
  },
  plugins: [],
}
