/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Terracotta Field Notes palette
        terracotta: {
          50: '#FDF3F1',
          100: '#F9E4E0',
          200: '#F0C4BB',
          300: '#E39886',
          400: '#D4755D',
          500: '#C45A3B',  // Primary
          600: '#A8472E',
          700: '#8B3E2B',  // Dark mode primary
          800: '#6D3224',
          900: '#54281D',
          950: '#2D140F',
        },
        spinifex: {
          50: '#F2F6EF',
          100: '#E4ECDD',
          200: '#C9D9BA',
          300: '#A4C18E',
          400: '#82A36B',
          500: '#6B8E5C',  // Primary
          600: '#567349',
          700: '#445A3A',
          800: '#384931',
          900: '#303D2A',
          950: '#181F14',
        },
        ochre: {
          50: '#FDF8F1',
          100: '#FAEFDF',
          200: '#F4DFBE',
          300: '#ECC98E',
          400: '#E3B164',
          500: '#D4A574',  // Primary
          600: '#C08D5A',
          700: '#A07047',
          800: '#81593C',
          900: '#684A34',
          950: '#37261A',
        },
        charcoal: {
          50: '#F5F5F5',
          100: '#E8E8E8',
          200: '#D1D1D1',
          300: '#ABABAB',
          400: '#858585',
          500: '#666666',
          600: '#4D4D4D',
          700: '#3D3D3D',
          800: '#2E2E2E',
          900: '#1A1A1A',  // Primary
          950: '#0D0D0D',
        },
        saltbush: {
          50: '#FAFAF9',
          100: '#F5F3F0',  // Page ground
          200: '#E8E4DD',
          300: '#D6D0C7',
          400: '#BDB3A6',
          500: '#A39888',
          600: '#8A8072',
          700: '#70685D',
          800: '#5C554E',
          900: '#4D4741',
          950: '#272421',
        },
        mica: {
          50: '#FDFDFD',
          100: '#FAFAFA',
          200: '#F5F3F0',
          300: '#EDEAE6',
          400: '#E0DCD7',
          500: '#D0CBC4',
        },
        // Semantic colors (stored as RGB triplets in CSS variables)
        background: 'rgb(var(--background) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        muted: {
          DEFAULT: 'rgb(var(--muted) / <alpha-value>)',
          foreground: 'rgb(var(--muted-foreground) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          foreground: 'rgb(var(--accent-foreground) / <alpha-value>)',
        },
        border: 'rgb(var(--border) / <alpha-value>)',
        ring: 'rgb(var(--ring) / <alpha-value>)',
        card: {
          DEFAULT: 'rgb(var(--card) / <alpha-value>)',
          foreground: 'rgb(var(--card-foreground) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Geist Variable', 'Geist', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Geist Variable', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        // Modular scale 1.25
        'display-xl': ['clamp(3rem, 6vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '600' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.08', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-md': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.01em', fontWeight: '600' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.005em', fontWeight: '600' }],
        'heading-xl': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'heading-lg': ['1.375rem', { lineHeight: '1.25', letterSpacing: '0', fontWeight: '600' }],
        'heading-md': ['1.125rem', { lineHeight: '1.3', letterSpacing: '0.005em', fontWeight: '600' }],
        'heading-sm': ['1rem', { lineHeight: '1.35', letterSpacing: '0.01em', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7', letterSpacing: '0', fontWeight: '400' }],
        'body': ['1.0625rem', { lineHeight: '1.7', letterSpacing: '0', fontWeight: '400' }],
        'body-sm': ['0.9375rem', { lineHeight: '1.65', letterSpacing: '0', fontWeight: '400' }],
        'caption': ['0.8125rem', { lineHeight: '1.55', letterSpacing: '0.005em', fontWeight: '300' }],
        'caption-sm': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '300' }],
        'label': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '500' }],
        'label-sm': ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0.015em', fontWeight: '500' }],
        'data': ['0.875rem', { lineHeight: '1.55', letterSpacing: '0', fontWeight: '400' }],
        'data-sm': ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
      },
      spacing: {
        // 4px base unit
        '0': '0',
        '1': '0.25rem',   // 4px
        '2': '0.5rem',    // 8px
        '3': '0.75rem',   // 12px
        '4': '1rem',      // 16px
        '5': '1.25rem',   // 20px
        '6': '1.5rem',    // 24px
        '7': '1.75rem',   // 28px
        '8': '2rem',      // 32px
        '9': '2.25rem',   // 36px
        '10': '2.5rem',   // 40px
        '11': '2.75rem',  // 44px
        '12': '3rem',     // 48px
        '14': '3.5rem',   // 56px
        '16': '4rem',     // 64px
        '18': '4.5rem',   // 72px
        '20': '5rem',     // 80px
        '24': '6rem',     // 96px
        '28': '7rem',     // 112px
        '32': '8rem',     // 128px
        '36': '9rem',     // 144px
        '40': '10rem',    // 160px
        '44': '11rem',    // 176px
        '48': '12rem',    // 192px
      },
      borderRadius: {
        'tight': '2px',
        'DEFAULT': '6px',
        'card': '12px',
        'hero': '24px',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 4px 12px -4px rgba(26,26,26,0.08)',
        'card-hover': '0 8px 20px -6px rgba(26,26,26,0.1)',
        'raised': '0 12px 24px -8px rgba(26,26,26,0.12)',
        'overlay': '0 20px 40px -12px rgba(26,26,26,0.15)',
        'inner': 'inset 0 2px 4px -1px rgba(26,26,26,0.05)',
        'focus': '0 0 0 2px rgb(var(--ring))',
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
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      transitionDuration: {
        'micro': '120ms',
        'panel': '240ms',
        'page': '400ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      maxWidth: {
        'prose': '65ch',
        'prose-sm': '55ch',
        'prose-lg': '75ch',
      },
      zIndex: {
        'dropdown': '100',
        'sticky': '200',
        'modal': '300',
        'popover': '400',
        'tooltip': '500',
        'toast': '600',
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
}