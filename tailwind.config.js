/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        shell: {
          bg: '#0d0f12',
          panel: '#14171c',
          border: '#1f242c',
          text: '#d6d9de',
          dim: '#7a8290',
          accent: '#7aa2f7',
        },
      },
    },
  },
  plugins: [],
};
