import { NextRequest, NextResponse } from 'next/server';

/** Routes that require an active guest session */
const PROTECTED_PREFIXES = ['/dashboard', '/event'];

/** Routes that always pass through regardless of session */
const PUBLIC_PREFIXES = ['/api', '/admin', '/identify', '/rsvp', '/_next', '/favicon'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Always allow public prefixes
  if (PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  // Allow the home page
  if (pathname === '/') {
    return NextResponse.next();
  }

  // Check protected routes
  if (PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    const session = request.cookies.get('guest_session');

    if (!session?.value) {
      const identifyUrl = new URL('/identify', request.url);
      // Preserve intended destination so we can redirect after identification
      identifyUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(identifyUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  /*
   * Match all paths except static files.
   * The middleware handles the fine-grained allow/deny logic above.
   */
  matcher: ['/((?!_next/static|_next/image|images|icons|fonts|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)'],
};
