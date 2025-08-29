'use client';
import { createTheme } from '@mui/material/styles';
import { Noto_Sans_TC } from 'next/font/google';

const notoSansTc = Noto_Sans_TC({
  subsets: ['latin'],
});

// Mui 全域設定
const muiTheme = createTheme({
  typography: {
    fontFamily: `${notoSansTc.style.fontFamily}`,
  },
  palette: {
    primary: {
      main: '#1F242A',
    },
    secondary: {
      main: '#c79b63',
    },
    info: {
      main: '#bababa',
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 576,
      md: 768,
      lg: 992,
      xl: 1200,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        a {
          width: 100%;
          text-decoration: none;
          color: inherit;
        },
      `,
    },
  },

  // 允許使用 CSS 變數
  cssVariables: true,
});

export default muiTheme;
