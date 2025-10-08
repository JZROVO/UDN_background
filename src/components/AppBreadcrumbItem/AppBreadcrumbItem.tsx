import { ReactNode } from 'react';
import { Typography } from '@mui/material';

function AppBreadcrumbItem({
  children,
  isHasChildren,
}: Readonly<{ children: ReactNode; isHasChildren?: boolean }>) {
  return (
    <Typography
      sx={{
        color: isHasChildren ? 'gray' : 'text.primary',
        fontSize: '1.125rem',
        fontWeight: '500',
      }}
    >
      {children}
    </Typography>
  );
}

export default AppBreadcrumbItem;
