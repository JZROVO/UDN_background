'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box, Container, Breadcrumbs, IconButton } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

import AppBreadcrumbItem from '../AppBreadcrumbItem';

import routes from '@/data/routes';

export default function AppBreadcrumb() {
  const pathname = usePathname();
  const mainRoute = routes.find((route) => pathname.includes(route.path));
  const childRoute = mainRoute?.children?.find((route) =>
    pathname.includes(route.path)
  );

  return (
    <Container
      maxWidth={false}
      sx={{
        py: '1rem',
        boxShadow: { md: '0 0 3px #000' },
        backgroundColor: '#d8d8d8',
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
        <Link href="/" style={{ width: 'unset' }}>
          <IconButton>
            <LogoutIcon />
          </IconButton>
        </Link>
      </Box>
    </Container>
  );
}
