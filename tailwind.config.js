/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Notion-like neutral palette
        primary: {
          50: '#f7f7f5',
          100: '#f1f1ef',
          200: '#e6e6e3',
          300: '#d2d2cd',
          400: '#b5b3ad',
          500: '#9a9892',
          600: '#6f6c66',
          700: '#4c4a46',
          800: '#2f2e2a',
          900: '#1f1e1b',
        },
        accent: {
          50: '#f3f7ff',
          100: '#e6efff',
          200: '#c7dcff',
          300: '#9fbff7',
          400: '#6f9ded',
          500: '#4a7fe0',
          600: '#3567c8',
          700: '#2a55a5',
          800: '#233f7a',
          900: '#1b2f57',
        },
        // Text colors with proper contrast
        'text-primary': 'var(--text)',
        'text-secondary': 'var(--text-secondary)',
        'text-tertiary': 'var(--text-tertiary)',
        'text-muted': '#b7bbc0',
        // Background colors
        'bg-primary': 'var(--panel)',
        'bg-secondary': 'var(--bg)',
        'bg-tertiary': 'var(--panel-muted)',
        'bg-elevated': 'var(--panel)',
        // Borders and state colors
        'border': 'var(--border)',
        // Legacy support (keeping for compatibility)
        'text-high': 'var(--text)',
        'text-normal': 'var(--text-secondary)',
        'text-low': 'var(--text-tertiary)',
        'bg-panel': 'var(--panel)',
        'brand': 'var(--accent)',
        'error': 'var(--error)',
        'success': 'var(--success)',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      boxShadow: {
        'soft': '0 1px 3px rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'strong': '0 12px 28px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      transitionDuration: {
        '250': '250ms',
      },
    },
  },
  plugins: [],
}
