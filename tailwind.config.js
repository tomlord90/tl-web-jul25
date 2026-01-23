/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      colors: {
        // Refined 70s palette
        terracotta: {
          50: '#fef7f0',
          100: '#feecdc',
          200: '#fcd5b8',
          300: '#f9b889',
          400: '#f59358',
          500: '#f27234',
          600: '#e35a29',
          700: '#bc4423',
          800: '#963823',
          900: '#79311f',
          950: '#41160d',
        },
        olive: {
          50: '#f6f7f0',
          100: '#e9eddb',
          200: '#d5dcba',
          300: '#b8c491',
          400: '#9caa6c',
          500: '#7f8f4f',
          600: '#63713c',
          700: '#4c5731',
          800: '#3f472b',
          900: '#363d28',
          950: '#1b2012',
        },
        mustard: {
          50: '#fefbe8',
          100: '#fff8c2',
          200: '#ffed89',
          300: '#ffdc45',
          400: '#fcc815',
          500: '#ecb008',
          600: '#cc8804',
          700: '#a36107',
          800: '#864c0e',
          900: '#723e12',
          950: '#431f06',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f0',
          200: '#faf3e0',
          300: '#f5e8c8',
          400: '#edd9a8',
          500: '#e3c687',
          600: '#d4a85e',
          700: '#c08a46',
          800: '#9d6f3c',
          900: '#7f5b34',
          950: '#442e19',
        },
        // Dark mode surface
        surface: {
          DEFAULT: '#0a0a08',
          50: '#fafaf8',
          100: '#f5f5f0',
          elevated: '#141410',
          muted: '#1a1a16',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-up': 'slideUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-in-right': 'slideInRight 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'reveal': 'reveal 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(60px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      letterSpacing: {
        'tightest': '-0.05em',
        'extra-tight': '-0.03em',
      },
      lineHeight: {
        'extra-tight': '0.9',
        'tight': '1.1',
      },
    },
  },
  plugins: [],
}
