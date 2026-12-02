/** Design tokens: warm-neutral paper, charcoal ink, one forest-green accent. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f6f6f3',
        card: '#fbfbf9',
        ink: '#23262a',
        muted: '#5d636b',
        line: '#dcdcd6',
        forest: { DEFAULT: '#2f6b4f', dark: '#245240', tint: '#e6efe9' },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
