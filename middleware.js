import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt.js';

export function middleware(req) {
  const token = req.cookies.get('token')?.value;

  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  try {
    const decoded = verifyToken(token);
    if (decoded) {
      return NextResponse.next();
    }
  } catch (err) {
    console.log(err);
    return NextResponse.redirect(new URL('/login', req.url));
  }
}

export const config = {
  matcher: ['/admin/:path*'],
};
