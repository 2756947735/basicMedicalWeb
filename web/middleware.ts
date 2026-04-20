import createMiddleware from 'next-intl/middleware'
import { routing } from './lib/i18n/routing'

export default createMiddleware(routing)

// next-intl default matcher — excludes API, Next.js internals, Vercel internals,
// Sanity Studio, and static files (anything with a dot).
export const config = {
  matcher: ['/((?!api|_next|_vercel|studio|.*\\..*).*)'],
}
