import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookie = request.cookies.get('BadgeToken');

  if (!cookie?.value && pathname !== '/') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (cookie?.value && pathname === '/') {
    return NextResponse.redirect(new URL('/badges/badge-add', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
