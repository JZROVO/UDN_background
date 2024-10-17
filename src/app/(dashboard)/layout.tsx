import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Box, Stack } from '@mui/material';

import MobileHeader from '@/components/MobileHeader';
import Sidebar from '@/components/Sidebar';
import AppBreadcrumb from '@/components/AppBreadcrumb';

import routeForm from '@/data/routeForm';

export const metadata: Metadata = {
  title: '徽章管理系統－後台｜聯合報',
};
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Box component="main">
      <Stack component="section" direction={{ xs: 'column', md: 'row' }}>
        <Box
          component="aside"
          sx={{ flexShrink: '0', display: { xs: 'none', md: 'block' } }}
        >
          <Sidebar routeForm={routeForm}>徽章後台管理(beat v1.0)</Sidebar>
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
