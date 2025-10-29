/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: {
          light: '#FFFFFF',
          dark: '#050B18'
        },
        foreground: {
          light: '#111827',
          dark: '#EAF2FF'
        },
        primary: '#8A7CFF',
        secondary: '#12F7D6',
        accent: '#5CE1E6',
        muted: {
          light: '#F3F4F6',
          dark: '#0B1424'
        }
      },
      fontFamily: {
        sans: ['Sora', 'System']
      },
      borderRadius: {
        xl: '24px'
      }
    }
  },
  plugins: []
};
