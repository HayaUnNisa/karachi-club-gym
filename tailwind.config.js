/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#2F6BFF', dark: '#1F4FE0', soft: '#6F9BFF' },
        led: { DEFAULT: '#FFC94A', soft: '#FFE29A' },
        neonpink: '#FF3EC8',
        ink: { DEFAULT: '#05070D', 900: '#05070D', 800: '#090D17', 700: '#0F1522', 600: '#172033', 500: '#263049' },
        mist: { DEFAULT: '#EEF2FB', 200: '#DFE6F5', 300: '#C3CEE6' },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Montserrat', 'sans-serif'],
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        flicker: { '0%,18%,22%,25%,53%,57%,100%': { opacity: '1' }, '20%,24%,55%': { opacity: '0.45' } },
      },
      animation: { marquee: 'marquee 32s linear infinite', flicker: 'flicker 6s linear infinite' },
    },
  },
  plugins: [],
}
