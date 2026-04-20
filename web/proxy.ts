import createMiddleware from 'next-intl/middleware'
import { routing } from './lib/i18n/routing'

export default createMiddleware(routing)

// Match all paths except: API routes, Next.js internals, the Sanity Studio,
// static files (anything containing a dot).
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|studio|favicon.ico|.*\\..*).*)',
  ],
}
