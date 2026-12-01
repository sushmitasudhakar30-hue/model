export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2.5rem' }, screens: { xl: '1280px' } },
    extend: {
      colors: { ink: '#0b0806', gold: '#c9a46a', cream: '#f3ece4' },
      fontFamily: { ui: ['Montserrat', 'sans-serif'], display: ['"Cormorant Garamond"', 'serif'] },
      letterSpacing: { wider2: '0.25em', widest2: '0.4em' },
    },
  },
  plugins: [],
};
