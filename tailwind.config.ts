import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // RPM Light Editorial palette
        ink: {
          DEFAULT: '#111111',
          soft: '#333333',
          muted: '#666666',
        },
        paper: {
          DEFAULT: '#FAFAF8',
          warm: '#F5F2EC',
          border: '#E8E5DF',
        },
        navy: {
          DEFAULT: '#0F2D4A',
          hover: '#1A4872',
          light: '#EEF3F8',
          mid: '#3E6D9C',
        },
        gold: '#C9A43C',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      fontSize: {
        '5xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '6xl': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        '7xl': ['4.5rem', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
        '8xl': ['6rem', { lineHeight: '1.0', letterSpacing: '-0.04em' }],
      },
      spacing: {
        section: '7rem',
        'section-sm': '4rem',
      },
      maxWidth: {
        prose: '68ch',
        site: '1280px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
