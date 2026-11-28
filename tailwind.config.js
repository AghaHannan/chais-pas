/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        line: '#E5E7EB',
        cobalt: '#1B365D',
        terra: '#D95D39',
        'terra-ink': '#A8431F',
        sage: '#1E7F5C',
        ink: '#1F2937',
        muted: '#5B6472',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
