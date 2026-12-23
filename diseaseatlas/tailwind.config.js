const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: v('canvas'),
        surface: v('surface'),
        ink: v('ink'),
        muted: v('muted'),
        line: v('line'),
        brand: v('brand'),
        accent: v('accent'),
        bio: v('bio'),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11,29,58,.05), 0 10px 28px -14px rgba(11,29,58,.16)',
        lift: '0 2px 4px rgba(11,29,58,.06), 0 18px 36px -16px rgba(11,29,58,.28)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        rung: { '0%,100%': { opacity: '.25' }, '50%': { opacity: '.95' } },
        scan: { '0%': { transform: 'translateY(-10%)', opacity: '0' }, '10%': { opacity: '1' }, '90%': { opacity: '1' }, '100%': { transform: 'translateY(110%)', opacity: '0' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        pageIn: { from: { opacity: '0', transform: 'translateY(6px)' }, to: { opacity: '1', transform: 'none' } },
        toastIn: { from: { opacity: '0', transform: 'translateY(10px) scale(.98)' }, to: { opacity: '1', transform: 'none' } },
        drawerIn: { from: { transform: 'translateX(100%)' }, to: { transform: 'none' } },
        pop: { from: { opacity: '0', transform: 'scale(.97)' }, to: { opacity: '1', transform: 'none' } },
        dots: { '0%,80%,100%': { opacity: '.25' }, '40%': { opacity: '1' } },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        rung: 'rung 3.2s ease-in-out infinite',
        scan: 'scan 6s linear infinite',
        pageIn: 'pageIn .35s ease-out both',
        toastIn: 'toastIn .25s ease-out both',
        drawerIn: 'drawerIn .28s cubic-bezier(.2,.8,.2,1) both',
        pop: 'pop .18s ease-out both',
      },
    },
  },
  plugins: [],
};
