import type { Config } from 'tailwindcss';

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        sunken: token('sunken'),
        soon: token('soon'),
        ink: token('ink'),
        muted: token('muted'),
        rule: token('rule'),
        accent: token('accent'),
        cheap: token('cheap'),
        'bar-cheap': token('bar-cheap'),
        'bar-mid': token('bar-mid'),
        'bar-dear': token('bar-dear'),
        dear: token('dear'),
        'series-1': token('series-1'),
        'series-2': token('series-2'),
        'series-3': token('series-3'),
        'series-4': token('series-4'),
        'series-5': token('series-5'),
        // Fixed in both themes: the breaking bar, the departure-board slabs and heatmap tiles carry
        // white text, so they keep one validated value instead of flipping with the theme.
        breaking: '#b02424',
        'on-breaking': '#ffffff',
        board: '#141518',
        'board-raised': '#1d1f23',
        'board-ink': '#f0ede5',
        'board-muted': '#a6a298',
        'board-rule': '#2f3136',
        amber: '#f2a600',
        'board-up': '#6fcf8f',
        'board-down': '#ff8a7a',
      },
      // Motion tokens (src/motion/tokens.ts); every transition utility defaults to them.
      transitionDuration: {
        DEFAULT: 'var(--m-fast)',
        instant: 'var(--m-instant)',
        fast: 'var(--m-fast)',
        base: 'var(--m-base)',
        scene: 'var(--m-scene)',
        slow: 'var(--m-slow)',
      },
      transitionTimingFunction: {
        DEFAULT: 'var(--ease-standard)',
        standard: 'var(--ease-standard)',
        exit: 'var(--ease-exit)',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config;
