/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0b2447', 2: '#16386b', deep: '#071833' },
        accent: { DEFAULT: '#e08a1e', light: '#f3a63d' },
        paper: '#f4f7fb',
        ink: '#0b1f3a',
        mute: '#56667d',
        line: '#d9e2ee',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        marquee: 'marquee 50s linear infinite',
      },
    },
  },
  plugins: [],
};
