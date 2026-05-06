/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#eef5ed',
          100: '#d6e5d3',
          300: '#8fac87',
          500: '#436f3b',
          700: '#244922',
          900: '#102716'
        },
        earth: {
          50: '#fbf8ef',
          100: '#efe5cb',
          300: '#c7a86d',
          500: '#92713e',
          700: '#5e472a'
        },
        stone: {
          100: '#f6f4ee',
          300: '#d9d4c8',
          600: '#706a5f',
          800: '#2c3029'
        }
      },
      boxShadow: {
        soft: '0 22px 70px rgba(16, 39, 22, 0.14)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif']
      }
    }
  },
  plugins: []
};
