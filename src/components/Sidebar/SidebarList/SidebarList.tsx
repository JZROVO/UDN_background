'use client';
import { Fragment, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Box,
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

import routes from '@/data/routes';
import { IRoutes } from '@/types/interface';

export default function SidebarItem() {
  const [collapseState, setCollapseState] = useState<Record<string, boolean>>(
    {}
  );

  const pathname = usePathname();

  const collapseHandle = (route: IRoutes) => {
    const { id } = route;
    setCollapseState((pre) => ({ [id]: !pre[id] }));

    // if (!children) {
    //   onMobileClose?.();
    // }
  };

  // 檢查是否子頁面
  const hasChildren = (children: IRoutes['children']) => {
    return children && children.some((child) => child.sideBarShow);
  };

  return (
    <>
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
                pathname.startsWith(route.path) && !hasChildren(route.children)
                  ? 'none'
                  : 'auto',
              '&:hover': {
                color: 'secondary.main',
                textShadow: '#c79b63 1px 0 10px',
              },
            }}
          >
            {hasChildren(route.children) ? (
              <div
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
                      <ExpandMoreIcon />
                    ) : (
                      <KeyboardArrowRightIcon />
                    ))}
                </ListItemButton>
              </div>
            ) : (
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
                </ListItemButton>
              </Link>
            )}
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
                        <Link href={childRoute.path}>
                          <ListItemButton
                            sx={{
                              pl: 9,
                              color: pathname.startsWith(childRoute.path)
                                ? '#c79b63'
                                : undefined,
                              '&:hover': {
                                color: 'secondary.main',
                                textShadow: '#c79b63 1px 0 10px',
                              },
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
    </>
  );
}
