import { ReactNode } from 'react';
import Link from 'next/link';

function NavLink({
  children,
  href,
}: Readonly<{ children: ReactNode; href: string }>) {
  return <Link href={href}>{children}</Link>;
}

export default NavLink;
