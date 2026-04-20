import { NextRequest, NextResponse } from 'next/server'

// Hand-rolled locale routing — avoids next-intl middleware edge-runtime issues.
// Responsibility: redirect / → /<locale> based on Accept-Language; let
// everything under /en/* or /zh/* pass through untouched.

const LOCALES = ['en', 'zh'] as const
type Locale = (typeof LOCALES)[number]
const DEFAULT_LOCALE: Locale = 'en'

function pickLocale(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE
  // Parse Accept-Language, find the first supported locale.
  const candidates = header
    .split(',')
    .map((part) => part.split(';')[0].trim().toLowerCase())
  for (const c of candidates) {
    if (c.startsWith('zh')) return 'zh'
    if (c.startsWith('en')) return 'en'
  }
  return DEFAULT_LOCALE
}

export default function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl

  // Already locale-prefixed → pass through
  const prefixMatch = pathname.match(/^\/(en|zh)(?:\/|$)/)
  if (prefixMatch) return NextResponse.next()

  // Root or un-prefixed path → redirect to preferred locale
  const locale = pickLocale(req.headers.get('accept-language'))
  const url = req.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  url.search = search
  return NextResponse.redirect(url)
}

export const config = {
  // Skip API, Next.js internals, Vercel internals, Sanity Studio, and static files.
  matcher: ['/((?!api|_next|_vercel|studio|.*\\..*).*)'],
}
