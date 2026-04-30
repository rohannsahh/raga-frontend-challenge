/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0a0a0f',
          elevated: '#12121a',
        },
        surface: {
          DEFAULT: '#12121a',
          hover: '#1a1a26',
          border: 'rgba(255,255,255,0.06)',
        },
        accent: {
          DEFAULT: '#00f5d4',
          violet: '#7b2fbe',
          amber: '#ffb547',
          red: '#ff4d6d',
        },
        ink: {
          DEFAULT: '#e8e8f0',
          muted: '#8a8aa0',
          dim: '#5a5a72',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        display: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(2.5rem, 7vw, 6rem)',
        display: 'clamp(1.75rem, 4vw, 3rem)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,245,212,0.4), 0 0 32px rgba(0,245,212,0.18)',
        'glow-violet': '0 0 0 1px rgba(123,47,190,0.4), 0 0 32px rgba(123,47,190,0.22)',
        glass: '0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)',
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
}
