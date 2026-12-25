/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#FADADD',
        rose: '#E8A0BF',
        mauve: '#A66A85',
        plum: '#65465B',
        pearl: '#FFF9FC',
        cream: '#FFF6E9',
        lavender: '#EDE4F7',
        petal: '#FFF0F5',
      },
      fontFamily: {
        mono: ['"DM Mono"', '"Courier New"', 'monospace'],
        serif: ['"Cormorant Garamond"', '"Times New Roman"', 'serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        soft: '0 8px 24px rgba(166, 106, 133, 0.12)',
        card: '0 6px 18px rgba(101, 70, 91, 0.10)',
      },
      borderRadius: {
        postcard: '18px',
      },
    },
  },
  plugins: [],
}
