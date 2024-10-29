import { PropsWithChildren } from 'react';
import { Menu, IconButton, Tooltip } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import { ITableActions } from '@/types/table';

export default function TableActions({
  index,
  anchorEl,
  openMenu,
  children,
  onHandleClick,
  onHandleClose,
}: PropsWithChildren<ITableActions>) {
  return (
    <>
      <Tooltip title="More Actions">
        <IconButton
          id="basic-button"
          aria-controls={openMenu ? `menu-${index}` : undefined}
          aria-haspopup="true"
          aria-expanded={openMenu ? 'true' : undefined}
          onClick={onHandleClick}
        >
          <MoreVertIcon />
        </IconButton>
      </Tooltip>
      <Menu
        id={`menu-${index}`}
        anchorEl={anchorEl}
        open={openMenu}
        onClose={onHandleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        {children}
      </Menu>
    </>
  );
}
