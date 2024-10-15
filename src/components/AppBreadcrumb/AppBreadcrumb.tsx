'use client';
import { usePathname } from 'next/navigation';
import { Container, Breadcrumbs } from '@mui/material';
import AppBreadcrumbItem from '../AppBreadcrumbItem';

import routeForm from '@/data/routeForm';

export default function AppBreadcrumb() {
  const pathname = usePathname();
  const mainRoute = routeForm.find((route) => pathname.includes(route.path));
  const childRoute = mainRoute?.children?.find((route) =>
    pathname.includes(route.path)
  );

  return (
    <Container
      maxWidth={false}
      sx={{ py: '1.5rem', boxShadow: { md: '0 0 3px #000' } }}
    >
      <Breadcrumbs
        aria-label="breadcrumb"
        sx={{ fontSize: '1.125rem', fontWeight: '500' }}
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
