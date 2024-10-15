import { ReactNode } from 'react';
import type { Metadata } from 'next';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { Box, ThemeProvider, CssBaseline } from '@mui/material';

import muiTheme from '@/app/muiTheme';

export const metadata: Metadata = {
  title: '徽章管理系統｜聯合報',
  description: '聯合報數位版徽章管理系統',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={muiTheme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
