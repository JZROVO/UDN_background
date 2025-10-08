import { PropsWithChildren } from 'react';
import type { Metadata } from 'next';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { ThemeProvider, CssBaseline } from '@mui/material';

import muiTheme from '@/app/muiTheme';

export const metadata: Metadata = {
  title: '徽章管理系統｜聯合報',
  description:
    '聯合報數位版徽章管理系統，整合會員資料管理、用戶行為追蹤、徽章獎勵機制及 EDM 自動化報表，打造完整的數位會員經營工具。',
};

export default function RootLayout({ children }: PropsWithChildren) {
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
