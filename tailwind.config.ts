import type { Config } from 'tailwindcss'

const config: Config = {
  prefix: 'tw-',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx,html}',
  ],
  theme: {
    screens: {
      xsmall: '0',
      small: '576px',
      medium: '768px',
      large: '992px',
      xlarge: '1200px',
      xxlarge: '1536px',
    },

    extend: {
      borderWidth: {
        '0.5': '0.5px',
      },
      backgroundColor: {
        primary: '#000',
        secondary: '#fff',
        action: '#0dcaf0',
        dark: '#212529',
        light: '#f8f9fa',
        gray: '#8492a6',
        lightgray: '#F7F7F7',
        dolby: '#050505',
      },
      colors: {
        primary: '#000',
        secondary: '#fff',
        action: '#0dcaf0',
        neonBlue: '#0088ff',
        success: '#198754',
        warning: '#ffc107',
        danger: '#dc3545',
        info: '#0dcaf0',
        white: '#fff',
        black: '#000',
        dark: '#212529',
        light: '#f8f9fa',
        gray: '#8492a6',
        customGray: '#F4F5F8',
        lightgray: '#F7F7F7',
        borderGray: '#DFDFDF'
      },
      minWidth: {
        '3/4': '75%',
        '1/2': '50%',
        '1/3': '33.333333%',
        '1/4': '25%',
        '1/5': '20%',
        '1/6': '16.6666%',
        '1/7': '14.2857%',
        '1/8': '12.5%'
      },

      animationDuration: {
        slow: '4s',
        moderate: '1s',
        fast: '500ms'
      },
      animation: {
        'fade-out': 'fadeOut 3000ms ease-in forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          'from': { boxShadow: '0 0 10px #0088ff, 0 0 20px #0088ff' },
          'to': { boxShadow: '0 0 20px #0088ff, 0 0 30px #0088ff' },
        }
      },
      fontSize: {
        'xxs': '0.625rem', // 10px
        'tiny': '0.25rem',  // 8px
      }
    }
  },
  plugins: []
}
export default config
