'use client';
import { usePathname, useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Breadcrumbs,
  IconButton,
  Tooltip,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

import AppBreadcrumbItem from '../AppBreadcrumbItem';

import routes from '@/data/routes';
import { auth } from '@/lib/firebase';

export default function AppBreadcrumb() {
  const pathname = usePathname();
  const router = useRouter();

  const mainRoute = routes.find((route) => pathname.includes(route.path));
  const childRoute = mainRoute?.children?.find((route) =>
    pathname.includes(route.path)
  );

  const handleSignOut = async () => {
    try {
      await auth.signOut();
      document.cookie = `BadgeToken=; Max-Age=0; path=/`;
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        py: '1rem',
        boxShadow: { md: '0 0 3px #000' },
        backgroundColor: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 1,
        display: 'flex',
        justifyContent: 'space-between',
        alignItem: 'center',
      }}
    >
      <Breadcrumbs
        aria-label="breadcrumb"
        sx={{ display: 'flex', fontSize: '1.125rem', fontWeight: '500' }}
      >
        {childRoute ? (
          <AppBreadcrumbItem href={mainRoute?.path}>
            {mainRoute?.label}
          </AppBreadcrumbItem>
        ) : (
          <AppBreadcrumbItem>{mainRoute?.label}</AppBreadcrumbItem>
        )}
        {childRoute && (
          <AppBreadcrumbItem>{childRoute?.label}</AppBreadcrumbItem>
        )}
      </Breadcrumbs>
      <Box sx={{ mr: { md: '1rem' }, '&:hover': { color: 'primary.main' } }}>
        <Tooltip title="登出">
          <IconButton
            onClick={handleSignOut}
            sx={{ mr: '1rem', '&:hover': { color: 'primary.main' } }}
          >
            <LogoutIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Container>
  );
}
