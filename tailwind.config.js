/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        ink: '#1A1D22',
        muted: '#5B6169',
        surface: '#FFFFFF',
        line: '#E4E1D9',

        night: '#0E1116',
        'night-surface': '#171B22',
        cloud: '#EDEEF0',
        'cloud-muted': '#98A0AB',
        'night-line': '#262B33',

        juniper: {
          DEFAULT: '#1F6F5C',
          soft: '#2C8B73',
          deep: '#134A3D',
        },
        gold: {
          DEFAULT: '#C9A227',
          soft: '#E0BE55',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        contour:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cpath d='M0 300 Q100 250 200 300 T400 300' stroke='%231F6F5C' stroke-width='1' fill='none' opacity='0.08'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        rise: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        rise: 'rise 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}
