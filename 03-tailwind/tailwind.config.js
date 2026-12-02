/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#ffca28',
          yellowHover: '#ffb300',
          red: '#e53935',
          redLight: '#ef5350',
          price: '#00796b',
          priceDark: '#4db6ac',
        },
      },
      screens: {
        grid2: '481px',
        grid3: '769px',
        grid4: '1025px',
      },
    },
  },
  plugins: [],
};
