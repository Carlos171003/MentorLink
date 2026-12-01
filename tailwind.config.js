/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          500: '#4F46E5',
          600: '#2A4BF2',
          700: '#1D3BBF',
          gradientStart: '#2A4BF2',
          gradientEnd: '#7C8CFF',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F8F9FC',
          muted: '#F1F3F7',
          border: '#E6E8F0',
        },
        content: {
          primary: '#0B1220',
          secondary: '#3B4658',
          muted: '#6B7789',
          faint: '#9AA4B2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}

