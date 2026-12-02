/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366F1',
          50: '#eef0ff',
          100: '#e0e3ff',
          200: '#c6caff',
          300: '#a3a9ff',
          400: '#8389fb',
          500: '#6366F1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        ink: {
          50: '#f4f6fb',
          100: '#e7eaf3',
          200: '#c9cee0',
          300: '#9aa3c0',
          400: '#5f6890',
          500: '#394163',
          600: '#232a47',
          700: '#161c36',
          800: '#0f1526',
          900: '#0A0E1A',
          950: '#06080f',
        },
      },
      boxShadow: {
        card: '0 10px 40px -12px rgba(15, 23, 42, 0.18)',
        'card-hover': '0 24px 60px -16px rgba(15, 23, 42, 0.28)',
        glow: '0 0 50px -8px rgba(99, 102, 241, 0.55)',
        'glow-accent': '0 0 50px -8px rgba(236, 72, 153, 0.5)',
        'glow-emerald': '0 0 40px -8px rgba(16, 185, 129, 0.5)',
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        blob: 'blob 12s ease-in-out infinite',
        flow: 'flow 1.6s linear infinite',
        'pulse-ring': 'pulseRing 2.4s ease-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        flow: {
          '0%': { strokeDashoffset: '24' },
          '100%': { strokeDashoffset: '0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #EC4899 100%)',
        'brand-gradient-soft':
          'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.12) 50%, rgba(236,72,153,0.12) 100%)',
        'ink-gradient': 'linear-gradient(180deg, #0B1220 0%, #0A0E1A 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Sora', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
