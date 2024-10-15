'use client';
import { createTheme } from '@mui/material/styles';
import { Noto_Sans_TC } from 'next/font/google';
import { red } from '@mui/material/colors';
``;

const notoSansTc = Noto_Sans_TC({
  subsets: ['latin'],
});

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
        body {
          background-color: #d8d8d8;
        }
      `,
    },
  },
});

export default muiTheme;
