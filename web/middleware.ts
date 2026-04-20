import createMiddleware from 'next-intl/middleware'
import { routing } from './lib/i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Run on all paths except API, internal, and static assets.
  matcher: ['/((?!api|_next|studio|.*\\..*).*)'],
}
