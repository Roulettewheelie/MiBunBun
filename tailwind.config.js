/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#FADADD',
        rose: '#E8A0BF',
        mauve: '#D6A9C0',
        plum: '#F2DCE7',
        pearl: '#FFF9FC',
        cream: '#FFF6E9',
        lavender: '#EDE4F7',
        petal: '#FFF0F5',
        ink: '#12090E',
        ink2: '#1D1118',
        ink3: '#2A1822',
      },
      fontFamily: {
        mono: ['"DM Mono"', '"Courier New"', 'monospace'],
        serif: ['"Cormorant Garamond"', '"Times New Roman"', 'serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.35)',
        card: '0 18px 40px rgba(0,0,0,0.35)',
        glow: '0 0 0 1px rgba(244, 184, 210, 0.18), 0 12px 40px rgba(232, 160, 191, 0.12)',
      },
      borderRadius: {
        postcard: '18px',
      },
    },
  },
  plugins: [],
}
