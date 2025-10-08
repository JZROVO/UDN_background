'use client';

import { useState, useEffect, MouseEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, Button, Stack, IconButton, Typography } from '@mui/material';

import Popover from '@mui/material/Popover';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import { auth } from '@/lib/firebase';

import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import LogoutIcon from '@mui/icons-material/Logout';

import { SidebarList } from '../index';

/**
 * Firebase 回傳用戶資料格式
 */
type TUserData = {
  displayName: string;
  email: string;
  phoneNumber: string;
  photoURL: string;
  providerId: string;
  uid: string;
};

export default function SidebarMain({
  onMobileClose,
}: {
  onMobileClose?: () => void;
}) {
  const router = useRouter();
  const [userData, setUserData] = useState<TUserData>({
    displayName: '',
    email: '',
    phoneNumber: '',
    photoURL: '',
    providerId: '',
    uid: '',
  });

  const [userSetting, setUserSetting] = useState<null | HTMLElement>(null);
  const open = Boolean(userSetting);
  const handleClickUserSetting = (event: MouseEvent<HTMLButtonElement>) => {
    setUserSetting(event.currentTarget);
  };
  const handleClosSetting = () => {
    setUserSetting(null);
  };

  /**
   * 處理用戶登出功能
   */
  const handleSignOut = async () => {
    try {
      await auth.signOut();
      document.cookie = `BadgeToken=; Max-Age=0; path=/`;
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  /**
   * 從 localStorage 取得用戶資料
   */
  useEffect(() => {
    const getUserData = JSON.parse(
      localStorage.getItem('UDN_userdata') as string
    );
    setUserData(getUserData);
  }, []);

  return (
    <>
      <Stack
        role="presentation"
        sx={{
          position: 'sticky',
          top: '0',
          left: '0',
          zIndex: 2,
          justifyContent: 'space-between',
          py: '1rem',
          boxShadow: '0px 0px 5px #000',
          backgroundColor: '#1f242a',
          color: '#fff',
          maxWidth: '208px',
          height: '100vh',
        }}
      >
        <Box>
          <Box
            component="header"
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              px: '2rem',
              mb: '1rem',
            }}
          >
            <Typography
              variant="h2"
              sx={{ fontSize: '1.5rem', fontWeight: '400' }}
            >
              {process.env.NEXT_PUBLIC_APP_NAME} <br />
              <Box component="span" sx={{ fontSize: '1rem' }}>
                ({process.env.NEXT_PUBLIC_APP_VERSION})
              </Box>
            </Typography>
            <IconButton
              aria-label="menu"
              sx={{
                mt: '2px',
                p: 0,
                color: 'inherit',
                display: { md: 'none' },
              }}
              onClick={onMobileClose}
            >
              <MenuOpenIcon />
            </IconButton>
          </Box>
          <List sx={{ p: '0' }}>
            <SidebarList />
          </List>
        </Box>
        <Button
          color="secondary"
          onClick={handleClickUserSetting}
          sx={{
            display: 'flex',
            flexDirection: 'row',
            gap: '0.5rem',
            padding: '0.25rem 2rem',
            justifyContent: 'start',
            alignItems: 'center',
          }}
        >
          <Avatar
            alt={userData.displayName}
            src={userData.photoURL}
            sx={{ width: 32, height: 32 }}
          />
          <Typography variant="body2" sx={{ color: 'white' }}>
            {userData.displayName}
          </Typography>
        </Button>
      </Stack>
      <Popover
        anchorEl={userSetting}
        open={open}
        onClose={handleClosSetting}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
      >
        <Box sx={{ minWidth: '250px', bgcolor: 'background.paper' }}>
          <nav aria-label="main mailbox folders">
            <List>
              <ListItem disablePadding>
                <ListItemButton onClick={handleSignOut}>
                  <ListItemIcon>
                    <LogoutIcon />
                  </ListItemIcon>
                  <ListItemText primary="登出" />
                </ListItemButton>
              </ListItem>
            </List>
          </nav>
        </Box>
      </Popover>
    </>
  );
}
