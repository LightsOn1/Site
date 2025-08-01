const plugin = require('tailwindcss/plugin');

module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        helvetica: ['Helvetica', 'sans-serif'],
        barlow: ['var(--font-barlow)', 'sans-serif'],
        lato: ['var(--font-lato)', 'sans-serif'],
      },
    },
  },
  plugins: [
    plugin(function({ addComponents }) {
      addComponents({
        '.text-title-bold': {
          fontFamily: 'Helvetica, sans-serif',
          fontWeight: '700',
          fontSize: '36px',
          lineHeight: '44px',
          letterSpacing: '0px',
        },
        '.text-subtitle-bold': {
          fontFamily: 'Helvetica, sans-serif',
          fontWeight: '700',
          fontSize: '24px',
          lineHeight: '30px',
          letterSpacing: '0.2px',
        },
        '.text-button-bold': {
          fontFamily: 'var(--font-barlow)',
          fontWeight: '700',
          fontSize: '18px',
          lineHeight: '24px',
          letterSpacing: '0.2px',
        },
        '.text-medium': {
          fontFamily: 'var(--font-lato)',
          fontWeight: '400',
          fontSize: '18px',
          lineHeight: '24px',
          letterSpacing: '0.1px',
        },
        '.text-normal': {
          fontFamily: 'var(--font-lato)',
          fontWeight: '400',
          fontSize: '16px',
          lineHeight: '20px',
          letterSpacing: '0.1px',
        },
        '.text-small': {
          fontFamily: 'var(--font-lato)',
          fontWeight: '400',
          fontSize: '12px',
          lineHeight: '14px',
          letterSpacing: '0.1px',
        },
      });
    }),
  ],
};
