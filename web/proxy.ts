import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './lib/i18n/routing'

/**
 * Geo-aware locale + market routing.
 *
 * 1. Vercel Edge auto-injects an `x-vercel-ip-country` request header
 *    with an ISO-3166 alpha-2 code (e.g. "VN", "ID"). We read it instead
 *    of the deprecated `request.geo` (removed in Next 15+).
 * 2. We map country → preferred locale (root visits redirect there) AND
 *    country → market segment (passed downstream via the x-bm-market
 *    request header so server components can filter content by market).
 *
 * SEO contract:
 * - Geo redirect ONLY fires on the bare root "/" — every other path
 *   (/about, /products, etc.) keeps its existing canonical 301 to /en
 *   so search engines see a stable URL and one canonical version.
 *   Manual language-switcher visits to /vi, /zh etc. are unaffected.
 * - hreflang tags on every page already declare all locale variants,
 *   so search engines discover all language versions independent of
 *   geo redirects.
 * - The market header is request-scoped only — it does not leak into
 *   page URLs, so there is one canonical URL per language regardless
 *   of visitor country (no duplicate-content penalty).
 */

const COUNTRY_TO_LOCALE: Record<string, string> = {
  // Vietnamese-language markets
  VN: 'vi',
  // Chinese-language markets
  CN: 'zh',
  TW: 'zh',
  HK: 'zh',
  MO: 'zh',
  SG: 'zh',
  // Everything else falls through to default (en)
}

const COUNTRY_TO_MARKET: Record<string, string> = {
  VN: 'vietnam',
  ID: 'indonesia',
  // Everything else → 'global'
}

const intlMiddleware = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  const country =
    (request.headers.get('x-vercel-ip-country') ?? '').toUpperCase()
  const market = COUNTRY_TO_MARKET[country] ?? 'global'

  // Country-aware redirect for the bare root URL only. The
  // next.config.ts redirects table handles legacy /about, /contact etc.
  // → /en/* so those keep their stable 301 destination.
  if (request.nextUrl.pathname === '/') {
    const targetLocale = COUNTRY_TO_LOCALE[country] ?? routing.defaultLocale
    const url = request.nextUrl.clone()
    url.pathname = `/${targetLocale}`
    const response = NextResponse.redirect(url, 307) // not 301 — geo can change between visits
    response.headers.set('x-bm-market', market)
    return response
  }

  // Forward the market header to the page handler so server components
  // can read it via headers() and use it to filter Sanity queries.
  const response = intlMiddleware(request)
  response.headers.set('x-bm-market', market)
  return response
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
