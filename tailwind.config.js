/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './index.template.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm Editorial tokens (open-design/design-systems/warm-editorial)
        background: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-warm': 'rgb(var(--surface-warm) / <alpha-value>)',
        'surface-card': 'rgb(var(--surface-card) / <alpha-value>)',
        'surface-dark': 'rgb(var(--surface-dark) / <alpha-value>)',
        'surface-dark-elevated': 'rgb(var(--surface-dark-elevated) / <alpha-value>)',
        foreground: 'rgb(var(--fg) / <alpha-value>)',
        muted: {
          DEFAULT: 'rgb(var(--surface-warm) / <alpha-value>)',
          foreground: 'rgb(var(--fg-muted) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          foreground: 'rgb(var(--accent-fg) / <alpha-value>)',
        },
        forest: {
          DEFAULT: 'rgb(var(--forest) / <alpha-value>)',
          foreground: 'rgb(var(--forest-fg) / <alpha-value>)',
        },
        ochre: {
          DEFAULT: 'rgb(var(--ochre) / <alpha-value>)',
        },
        border: 'rgb(var(--border) / <alpha-value>)',
        'border-soft': 'rgb(var(--border-soft) / <alpha-value>)',
        ring: 'rgb(var(--accent) / <alpha-value>)',
        card: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          foreground: 'rgb(var(--fg) / <alpha-value>)',
        },
        // Named editorial swatches
        terracotta: {
          50: '#FDF3F0',
          100: '#F9E3DC',
          200: '#F0C0B0',
          300: '#E2947B',
          400: '#D9704F',
          500: '#C0512F',
          600: '#A14124',
          700: '#82341D',
          800: '#652917',
          900: '#491F12',
          950: '#2A1109',
        },
        spinifex: {
          50: '#F1F6F4',
          100: '#DFECE7',
          200: '#C0D9CF',
          300: '#95BDB0',
          400: '#5D9685',
          500: '#2F5B4F',
          600: '#274C42',
          700: '#1F3D35',
          800: '#18302A',
          900: '#122420',
          950: '#0B1613',
        },
      },
      fontFamily: {
        display: ['"Newsreader Variable"', 'Newsreader', 'Georgia', '"Times New Roman"', 'serif'],
        serif: ['"Newsreader Variable"', 'Newsreader', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Geist Variable"', 'Geist', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6vw, 4.75rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(2.1rem, 4.2vw, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3.2vw, 2.5rem)', { lineHeight: '1.14', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.375rem, 2.4vw, 1.875rem)', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'heading-lg': ['1.375rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'heading-md': ['1.125rem', { lineHeight: '1.3', letterSpacing: '-0.005em' }],
        'heading-sm': ['1rem', { lineHeight: '1.35', letterSpacing: '0' }],
        'body-lg': ['1.125rem', { lineHeight: '1.65' }],
        'body': ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.9375rem', { lineHeight: '1.6' }],
        'label': ['0.875rem', { lineHeight: '1.45', letterSpacing: '0.005em' }],
        'label-sm': ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.01em' }],
        'meta': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
        'data': ['0.875rem', { lineHeight: '1.5' }],
        'data-sm': ['0.8125rem', { lineHeight: '1.45' }],
      },
      borderRadius: {
        tight: '4px',
        DEFAULT: '8px',
        card: '12px',
        lg: '16px',
        xl: '20px',
        full: '9999px',
      },
      boxShadow: {
        raised: '0 2px 16px rgba(28, 26, 23, 0.06)',
        'raised-dark': '0 4px 20px rgba(0, 0, 0, 0.35)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.2, 0, 0, 1)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.22s cubic-bezier(0.2, 0, 0, 1)',
        'accordion-up': 'accordion-up 0.18s cubic-bezier(0.2, 0, 0, 1)',
        'fade-in': 'fade-in 0.35s cubic-bezier(0.2, 0, 0, 1) both',
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
}
