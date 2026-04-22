/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        600: '600',
        700: '700',
      },
      colors: {
        'neon-blue': '#00d4ff',
        'neon-cyan': '#00ffcc',
        'dark-bg': '#030712',
        'dark-card': '#0a0f1e',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'vehicle-ping': 'vehicle-ping 2s ease-in-out infinite',
        'neon-border': 'neon-border 3s ease-in-out infinite',
        'flicker': 'flicker 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
