import type { Config } from 'tailwindcss';

const sharedConfig: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7fa',
          100: '#b3e8f0',
          200: '#80d9e6',
          300: '#4dcadc',
          400: '#26bfd5',
          500: '#0097a7',
          600: '#007c8a',
          700: '#00616d',
          800: '#004650',
          900: '#002b33',
        },
        secondary: {
          50: '#fef3e2',
          100: '#fce0b2',
          200: '#facc7f',
          300: '#f8b84c',
          400: '#f6a826',
          500: '#f59800',
          600: '#e68a00',
          700: '#cc7a00',
          800: '#b36a00',
          900: '#8a5200',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eeeeee',
          300: '#e0e0e0',
          400: '#bdbdbd',
          500: '#9e9e9e',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
        border: {
          light: '#e8ecef',
          DEFAULT: '#d1d9e0',
          dark: '#a0aab4',
        },
        background: {
          primary: '#ffffff',
          secondary: '#f8fafb',
          tertiary: '#f0f4f5',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
      },
    },
  },
};

export default sharedConfig;
