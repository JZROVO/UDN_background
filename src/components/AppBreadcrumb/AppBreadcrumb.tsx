'use client';

import { usePathname } from 'next/navigation';
import { Container, Breadcrumbs } from '@mui/material';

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
        py: '0.5rem',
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
    </Container>
  );
}
