/** Colours come from CSS variables so the admin dashboard can change the theme live. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: 'rgb(var(--gold-rgb) / <alpha-value>)',
        'gold-light': 'rgb(var(--gold-light-rgb) / <alpha-value>)',
        burgundy: 'rgb(var(--burgundy-rgb) / <alpha-value>)',
        navy: 'rgb(var(--navy-rgb) / <alpha-value>)',
        cream: 'rgb(var(--cream-rgb) / <alpha-value>)',
        'cream-deep': 'rgb(var(--cream-deep-rgb) / <alpha-value>)',
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
      },
      fontFamily: {
        names: 'var(--font-names)',
        script: 'var(--font-script)',
        body: 'var(--font-body)',
        display: 'var(--font-display)',
      },
    },
  },
  plugins: [],
};
