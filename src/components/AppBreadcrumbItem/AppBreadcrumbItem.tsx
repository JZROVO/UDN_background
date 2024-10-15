import { ReactNode } from 'react';
import Link from 'next/link';
import { Box, Typography } from '@mui/material';

function AppBreadcrumbItem({
  children,
  href,
}: Readonly<{ children: ReactNode; href?: string }>) {
  if (href) {
    return (
      <Link href={href}>
        <Box
          component="span"
          sx={{
            '&:hover': {
              textDecoration: 'underline',
            },
          }}
        >
          {children}
        </Box>
      </Link>
    );
  }
  return (
    <Typography
      sx={{
        color: 'text.primary',
        fontSize: '1.125rem',
        fontWeight: '500',
      }}
    >
      {children}
    </Typography>
  );
}

export default AppBreadcrumbItem;
