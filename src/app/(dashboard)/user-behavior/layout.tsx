import { PropsWithChildren, ReactNode } from 'react';

export default function UserBehaviorLayout({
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
