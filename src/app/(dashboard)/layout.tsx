import { PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { Box, Stack } from '@mui/material';

import MobileHeader from '@/components/MobileHeader';
import AppBreadcrumb from '@/components/AppBreadcrumb';
import { Sidebar } from '@/components/Sidebar';

export const metadata: Metadata = {
  title: '徽章管理系統｜聯合報',
};
export default function DashboardLayout({ children }: PropsWithChildren) {
  return (
    <Box component="main">
      <Stack component="section" direction={{ xs: 'column', md: 'row' }}>
        <Box
          component="aside"
          sx={{ flexShrink: '0', display: { xs: 'none', md: 'block' } }}
        >
          <Sidebar />
        </Box>
        <MobileHeader />
        <Box sx={{ flexGrow: '1' }}>
          <AppBreadcrumb />
          {children}
        </Box>
      </Stack>
    </Box>
  );
}
