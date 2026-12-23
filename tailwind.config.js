/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // surfaces
        night: token('night'),
        coal: token('coal'),
        ash: token('ash'),
        paper: token('paper'),
        // text and lines: these flip inside [data-tone="dark"]
        ink: token('ink'),
        muted: token('muted'),
        faint: token('faint'),
        line: token('line'),
        red: { DEFAULT: token('red'), deep: token('red-deep') },
        gold: token('gold'), // the crown in the logo; festive season accents
      },
      fontFamily: { sans: ['"Swan Sans"', '"Swan Sans Fallback"', 'system-ui', 'sans-serif'] },
      fontSize: {
        display: ['clamp(2.5rem, 0.9rem + 4.6vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
        title: ['clamp(2.125rem, 1.3rem + 2.8vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
        heading: ['clamp(1.625rem, 1.2rem + 1.6vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        subhead: ['clamp(1.1875rem, 1.1rem + 0.35vw, 1.4375rem)', { lineHeight: '1.3', letterSpacing: '-0.012em' }],
        lead: ['clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)', { lineHeight: '1.55' }],
      },
      transitionTimingFunction: { glide: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
