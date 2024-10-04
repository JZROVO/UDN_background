import { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Noto_Sans_TC } from 'next/font/google'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter'

import muiTheme from '@/utils/muiTheme'

const notoSansTc = Noto_Sans_TC({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: '徽章管理系統｜聯合報',
  description: '聯合報數位版徽章管理系統',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en">
      <body className={notoSansTc.className}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={muiTheme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  )
}
