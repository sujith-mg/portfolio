/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#03050B',
        surface: '#0A101F',
        elevated: '#0F172A',
        ink: {
          DEFAULT: '#F8FAFC',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
        line: 'rgba(148, 163, 184, 0.14)',
        accent: {
          DEFAULT: '#38BDF8',
          hover: '#7DD3FC',
          soft: 'rgba(56, 189, 248, 0.12)',
          cool: '#818CF8',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
