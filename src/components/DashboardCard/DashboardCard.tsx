import { PropsWithChildren } from 'react';
import { Card, Typography, CardContent } from '@mui/material';

function DashboardCard({
  title,
  children,
}: PropsWithChildren<{ title: string }>) {
  return (
    <Card sx={{ height: '100%' }}>
      <Typography
        variant="h3"
        sx={{
          padding: '1rem',
          fontSize: '1.125rem',
          backgroundColor: '#1F242A',
          color: '#fff',
        }}
      >
        {title}
      </Typography>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default DashboardCard;
