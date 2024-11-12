import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(req: NextRequest) {
  // Get the token from the request (this will give us the session data)
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })

  // If there is no token (meaning the user is not authenticated), redirect to login page
  if (!token) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }
  console.log(token.user)

  // If the token exists, continue the request
  return NextResponse.next()
}

// Specify the routes to protect
export const config = {
  matcher: ['/dashboard/:path*'], // Protect paths under '/dashboard'
}
