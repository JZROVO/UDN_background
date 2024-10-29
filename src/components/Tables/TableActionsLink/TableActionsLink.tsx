import { PropsWithChildren } from 'react';
import Link from 'next/link';
import { MenuItem } from '@mui/material';

export default function TableActionsLink({
  mainHref,
  index,
  children,
  onHandleClose,
}: PropsWithChildren<{
  mainHref: string;
  index: number;
  onHandleClose: () => void;
}>) {
  return (
    <MenuItem onClick={onHandleClose} sx={{ padding: 0 }}>
      <Link href={`${mainHref}${index}`} style={{ padding: '0.5rem 1rem' }}>
        {children}
      </Link>
    </MenuItem>
  );
}
