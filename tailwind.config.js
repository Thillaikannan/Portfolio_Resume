/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          white: '#FFFFFF',
          black: '#000000',
          bg: '#F7F7F7',
          dark: '#111111',
          charcoal: '#252525',
          purple: '#7655E8',
          blue: '#4263EB',
          muted: '#777777',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        floating: '0 10px 40px -10px rgba(0, 0, 0, 0.14), 0 2px 10px -2px rgba(0, 0, 0, 0.06)',
        card: '0 24px 60px -15px rgba(0, 0, 0, 0.22)',
        soft: '0 8px 30px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};
