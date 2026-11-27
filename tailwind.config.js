/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#172554',
          900: '#0f1a3d',
          800: '#172554',
          700: '#1e3a8a',
        },
        brand: {
          50: '#eef1fe',
          100: '#dfe4fd',
          200: '#c3ccfb',
          300: '#9aa9f7',
          400: '#6e82f2',
          500: '#4361EE',
          600: '#3449d6',
          700: '#2a3aad',
        },
        surface: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.04)',
        lift: '0 2px 4px rgba(15, 23, 42, 0.04), 0 12px 32px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
