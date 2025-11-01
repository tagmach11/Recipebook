// 강아지 톤 디자인 시스템
export const theme = {
  colors: {
    cream: '#F5F1EA',
    beige: '#E9E2D8',
    brown: '#A36A3F',
    accent: '#B86B3C',
    white: '#FFFFFF',
    black: '#1A1A1A',
    gray: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#EEEEEE',
      300: '#E0E0E0',
      400: '#BDBDBD',
      500: '#9E9E9E',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  },
  shadows: {
    sm: '0px 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0px 2px 6px rgba(0, 0, 0, 0.05)',
    lg: '0px 4px 12px rgba(0, 0, 0, 0.1)',
    inner: 'inset 0px 2px 4px rgba(0, 0, 0, 0.06)',
  },
  typography: {
    fontFamily: {
      primary: '"Pretendard", "Noto Sans KR", sans-serif',
    },
    fontSize: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '30px',
      '4xl': '36px',
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  breakpoints: {
    mobile: '375px',
    tablet: '768px',
    desktop: '1024px',
  },
}

export type Theme = typeof theme

