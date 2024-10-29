'use client';
import { useState } from 'react';
import { AppBar, Box, Toolbar, Typography, IconButton } from '@mui/material';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';

import Sidebar from '../Sidebar';

import routes from '@/data/routes';

function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuHandle = () => {
    setMenuOpen((pre) => !pre);
  };
  return (
    <>
      <AppBar position="sticky" sx={{ flexGrow: 1, display: { md: 'none' } }}>
        <Toolbar variant="dense">
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={menuHandle}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" color="inherit" component="h1">
            徽章後台管理(beat v1.0)
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer open={menuOpen} onClose={menuHandle}>
        <Box sx={{ minWidth: 250 }}>
          <Sidebar routes={routes} onMobileClose={menuHandle}>
            徽章後台管理 <br /> (beat v1.0)
          </Sidebar>
        </Box>
      </Drawer>
    </>
  );
}

export default MobileHeader;
