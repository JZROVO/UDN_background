'use client';
import { useState, Fragment, PropsWithChildren } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Box,
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLess from '@mui/icons-material/ExpandLess';

import { IRoutes } from '@/types/interface';

export default function Sidebar({
  routes,
  onMobileClose,
  children,
}: PropsWithChildren<{
  routes: IRoutes[];
  onMobileClose?: () => void;
}>) {
  const [collapseState, setCollapseState] = useState<Record<string, boolean>>(
    {}
  );

  const pathname = usePathname();

  const collapseHandle = (route: IRoutes) => {
    const { id, children } = route;
    setCollapseState((pre) => ({ [id]: !pre[id] }));

    if (!children) {
      onMobileClose?.();
    }
  };

  // 檢查是否子頁面
  const hasChildren = (children: IRoutes['children']) => {
    return children && children.some((child) => child.sideBarShow);
  };

  return (
    <>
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
          <Typography
            variant="h2"
            sx={{ fontSize: '1.5rem', fontWeight: '400' }}
          >
            {children}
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
          {routes.map((route) => (
            <Fragment key={route.id}>
              <ListItem
                disablePadding
                sx={{
                  color: pathname.startsWith(route.path)
                    ? 'secondary.main'
                    : undefined,
                  display: !route.sideBarShow ? 'none' : 'block',
                  pointerEvents:
                    pathname.startsWith(route.path) &&
                    !hasChildren(route.children)
                      ? 'none'
                      : 'auto',
                  '&:hover': {
                    color: 'secondary.main',
                    textShadow: '#c79b63 1px 0 10px',
                  },
                }}
              >
                <Link
                  href={route.path}
                  onClick={() => {
                    collapseHandle(route);
                  }}
                >
                  <ListItemButton
                    sx={{
                      px: '2rem',
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        marginRight: '1rem',
                        color: 'inherit',
                      }}
                    >
                      <route.icon />
                    </ListItemIcon>
                    <ListItemText
                      primary={route.label}
                      sx={{ marginRight: '0.5rem' }}
                    />
                    {hasChildren(route.children) &&
                      (collapseState[route.id] ? (
                        <ExpandLess />
                      ) : (
                        <ExpandMoreIcon />
                      ))}
                  </ListItemButton>
                </Link>
              </ListItem>
              <Box sx={{ boxShadow: 'inset 0px 0px 10px #0e1011a3' }}>
                {route.children &&
                  route.children.map(
                    (childRoute) =>
                      childRoute.sideBarShow && (
                        <Collapse
                          key={childRoute.id}
                          in={collapseState[route.id]}
                          timeout="auto"
                          unmountOnExit
                        >
                          <List component="div" disablePadding>
                            <Link
                              href={childRoute.path}
                              onClick={onMobileClose}
                            >
                              <ListItemButton
                                sx={{
                                  pl: 9,
                                  color: pathname.startsWith(childRoute.path)
                                    ? '#c79b63'
                                    : undefined,
                                }}
                              >
                                <ListItemText primary={childRoute.label} />
                              </ListItemButton>
                            </Link>
                          </List>
                        </Collapse>
                      )
                  )}
              </Box>
            </Fragment>
          ))}
        </List>
      </Box>
    </>
  );
}
