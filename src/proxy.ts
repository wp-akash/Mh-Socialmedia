import { NextResponse } from 'next/server';
import { auth, isAdminSession } from '@/auth';

export default auth((request) => {
  const { pathname, search } = request.nextUrl;

  // The old login address only redirects to /login
  if (pathname === '/admin/login' || isAdminSession(request.auth)) {
    return NextResponse.next();
  }

  // Server Actions and other writes get a 401; page visits go to the login page
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const loginUrl = new URL('/login', request.nextUrl);
  loginUrl.searchParams.set('callbackUrl', pathname + search);
  return NextResponse.redirect(loginUrl);
});

export const config = {
  matcher: ['/admin/:path*'],
};
