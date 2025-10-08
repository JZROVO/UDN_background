'use client';
import { AppBar, Box, Toolbar, Typography, IconButton } from '@mui/material';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';

import { Sidebar } from '@/components/Sidebar';
import { useToggle } from '@/hooks';

function MobileHeader() {
  const [menuOpen, handleMenuOpen, handleMenuClose] = useToggle();

  return (
    <>
      <AppBar position="sticky" sx={{ flexGrow: 1, display: { md: 'none' } }}>
        <Toolbar variant="dense">
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={handleMenuOpen}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" color="inherit" component="h1">
            {`${process.env.NEXT_PUBLIC_APP_NAME}(${process.env.NEXT_PUBLIC_APP_VERSION})`}
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        open={menuOpen}
        onClose={handleMenuClose}
        sx={{
          display: {
            md: 'none',
          },
        }}
      >
        <Box>
          <Sidebar onMobileClose={handleMenuClose} />
        </Box>
      </Drawer>
    </>
  );
}

export default MobileHeader;
