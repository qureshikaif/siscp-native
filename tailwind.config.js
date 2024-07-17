/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './App.tsx'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        'lato-regular': 'Lato-Regular',
        'lato-bold': 'Lato-Bold',
        'lato-black': 'Lato-Black',
        'lato-light': 'Lato-Light',
      },
    },
  },
  plugins: [],
};
