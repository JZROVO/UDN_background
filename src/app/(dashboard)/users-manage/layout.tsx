import { PropsWithChildren, ReactNode } from 'react';

export default function UserInfoLayout({
  dialog,
  children,
}: PropsWithChildren<{
  dialog: ReactNode;
}>) {
  return (
    <>
      {dialog}
      {children}
    </>
  );
}
