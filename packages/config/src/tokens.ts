// =====================================================
// Design Tokens – Unified Design System
// =====================================================

export const colors = {
  // Primary – Hospital teal/blue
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
  // Secondary – Warm accent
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
  // Neutral / Gray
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
  // Semantic
  success: {
    light: '#e8f5e9',
    main: '#2e7d32',
    dark: '#1b5e20',
  },
  warning: {
    light: '#fff3e0',
    main: '#ed6c02',
    dark: '#e65100',
  },
  error: {
    light: '#fce4ec',
    main: '#d32f2f',
    dark: '#b71c1c',
  },
  info: {
    light: '#e3f2fd',
    main: '#0288d1',
    dark: '#01579b',
  },
  // Backgrounds
  background: {
    primary: '#ffffff',
    secondary: '#f8fafb',
    tertiary: '#f0f4f5',
  },
  // Text
  text: {
    primary: '#1a1a2e',
    secondary: '#4a4a68',
    muted: '#8888a0',
    inverse: '#ffffff',
  },
  // Borders
  border: {
    light: '#e8ecef',
    default: '#d1d9e0',
    dark: '#a0aab4',
  },
} as const;

export const spacing = {
  0: '0px',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  2.5: '10px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
  24: '96px',
} as const;

export const typography = {
  fontFamily: {
    sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  lineHeight: {
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
  letterSpacing: {
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
  },
} as const;

export const borderRadius = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  full: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  popover: 1400,
  toast: 1500,
  tooltip: 1600,
} as const;

export const transitions = {
  fast: '150ms ease',
  normal: '250ms ease',
  slow: '350ms ease',
} as const;
