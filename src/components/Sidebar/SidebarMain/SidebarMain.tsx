import { Box, IconButton, List, Typography } from '@mui/material';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';

import { SidebarList } from '../index';

export default function SidebarMain({
  onMobileClose,
}: {
  onMobileClose?: () => void;
}) {
  return (
    <Box
      role="presentation"
      sx={{
        position: 'sticky',
        top: '0',
        left: '0',
        zIndex: 2,
        boxShadow: '0px 0px 5px #000',
        backgroundColor: '#1f242a',
        color: '#fff',
        height: '100vh',
      }}
    >
      <Box
        component="header"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          px: '2rem',
          py: '1.5rem',
          mb: '1rem',
        }}
      >
        <Typography variant="h2" sx={{ fontSize: '1.5rem', fontWeight: '400' }}>
          {process.env.NEXT_PUBLIC_APP_NAME} <br /> (
          {process.env.NEXT_PUBLIC_APP_VERSION})
        </Typography>
        <IconButton
          aria-label="menu"
          sx={{ mt: '2px', p: 0, color: 'inherit', display: { md: 'none' } }}
          onClick={onMobileClose}
        >
          <MenuOpenIcon />
        </IconButton>
      </Box>
      <List sx={{ p: '0' }}>
        <SidebarList />
      </List>
    </Box>
  );
}
