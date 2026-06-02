/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      colors: {
        background: { DEFAULT: 'var(--background)' },
        foreground: { DEFAULT: 'var(--foreground)' },
        primary: { DEFAULT: 'var(--primary)', foreground: 'var(--primary-foreground)' },
        secondary: { DEFAULT: 'var(--secondary)', foreground: 'var(--secondary-foreground)' },
        accent: { DEFAULT: 'var(--accent)', foreground: 'var(--accent-foreground)' },
        muted: { DEFAULT: 'var(--muted)', foreground: 'var(--muted-foreground)' },
        card: { DEFAULT: 'var(--card)', foreground: 'var(--card-foreground)' },
        border: { DEFAULT: 'var(--border)' },
        input: { DEFAULT: 'var(--input)' },
        ring: { DEFAULT: 'var(--ring)' },
        navy: {
          900: '#060D1F',
          800: '#0A1628',
          700: '#0F1F3D',
          600: '#1A2A4A',
          500: '#1E3560',
          400: '#2A4A7F',
        },
        cyan: {
          400: '#00E5FF',
          500: '#00BFFF',
          600: '#0099CC',
        },
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'calc(var(--radius) - 2px)',
        md: 'calc(var(--radius))',
        lg: 'calc(var(--radius) + 4px)',
        xl: 'calc(var(--radius) + 8px)',
      },
      animation: {
        'spin-slow': 'rotateOrbit 20s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        float: 'floatY 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};