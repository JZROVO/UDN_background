import { PropsWithChildren, ReactNode } from 'react';
import { Button, MenuItem } from '@mui/material';

function TableActionsButton({
  buttonIcon,
  children,
  onHandleClose,
  onHandleDialog,
}: PropsWithChildren<{
  buttonIcon: ReactNode;
  onHandleClose: () => void;
  onHandleDialog: () => void;
}>) {
  return (
    <MenuItem
      onClick={() => {
        onHandleClose();
        onHandleDialog();
      }}
      sx={{ p: 0 }}
    >
      <Button
        type="button"
        variant="text"
        startIcon={buttonIcon}
        sx={{ p: '0.5rem 1.5rem' }}
      >
        {children}
      </Button>
    </MenuItem>
  );
}

export default TableActionsButton;
