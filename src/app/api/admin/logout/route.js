import { NextResponse } from 'next/server';

export async function GET(request) {
  const url = request.nextUrl.clone();
  url.pathname = '/admin/login';
  const response = NextResponse.redirect(url);
  response.cookies.set('admin_token', '', {
    httpOnly: true,
    maxAge: 0,
    path: '/',
  });
  return response;
}
