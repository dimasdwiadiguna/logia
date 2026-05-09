import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#223865',
          50: '#EEF1F8',
          100: '#D5DCF0',
          200: '#AAB9E1',
          300: '#7F96D2',
          400: '#5473C3',
          500: '#223865',
          600: '#1C2E52',
          700: '#16243F',
          800: '#101A2C',
          900: '#0A1019',
        },
        cream: {
          DEFAULT: '#FDF8F3',
          50: '#FEFCFA',
          100: '#FDF8F3',
          200: '#F5EDE0',
          300: '#EDE2CD',
          400: '#E5D7BA',
        },
        terra: {
          DEFAULT: '#C8674A',
          light: '#E8815D',
          dark: '#A84F35',
        },
        warm: {
          50: '#FAF7F4',
          100: '#F3EDE5',
          200: '#E8DDD0',
          300: '#DCCDC0',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1.05' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
export default config
