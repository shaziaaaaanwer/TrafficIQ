/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce6f2',
          200: '#c0d2e8',
          300: '#94b3d8',
          400: '#618bc4',
          500: '#3e6dae',
          600: '#2d5592',
          700: '#264576',
          800: '#233c63',
          900: '#0d1b33',
          950: '#081226',
        },
        royal: {
          50: '#eef4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b4fd',
          400: '#6090fa',
          500: '#3b6cf6',
          600: '#254deb',
          700: '#1d3cd8',
          800: '#1e33af',
          900: '#1e2f8a',
        },
        ice: {
          50: '#f4f9fd',
          100: '#e8f1f9',
          200: '#d3e3f2',
          300: '#b0cde6',
        },
        accent: {
          cyan: '#22d3ee',
          amber: '#f59e0b',
          emerald: '#10b981',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgb(13 27 51 / 0.06), 0 8px 32px -8px rgb(13 27 51 / 0.08)',
        lift: '0 4px 20px -4px rgb(13 27 51 / 0.12), 0 16px 48px -12px rgb(13 27 51 / 0.14)',
        glow: '0 0 0 1px rgb(59 108 246 / 0.2), 0 8px 40px -8px rgb(59 108 246 / 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-600px 0' },
          '100%': { backgroundPosition: '600px 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
