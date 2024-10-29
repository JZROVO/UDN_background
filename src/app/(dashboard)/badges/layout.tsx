import { PropsWithChildren, ReactNode } from 'react';

export default function BadgesLayout({
  children,
  dialog,
}: PropsWithChildren<{ dialog: ReactNode }>) {
  return (
    <>
      {dialog}
      {children}
    </>
  );
}
