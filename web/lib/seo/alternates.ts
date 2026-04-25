import type { Metadata } from 'next'
import { routing, type Locale } from '@/lib/i18n/routing'

type Alternates = NonNullable<Metadata['alternates']>

/**
 * Build canonical + hreflang alternates for a page.
 *
 * Paths are resolved against `metadataBase` (set in the root layout —
 * currently https://www.basicmedical.com), so returning relative paths
 * here is correct.
 *
 * @param locale  current request's locale
 * @param path    page path WITHOUT the locale prefix (empty string for the
 *                locale homepage; leading slash is optional)
 *
 * Example: about page in EN →
 *   buildAlternates('en', '/about')
 *   ⇒ canonical: /en/about
 *     languages:  en → /en/about, zh → /zh/about, x-default → /en/about
 */
export function buildAlternates(locale: Locale, path = ''): Alternates {
  const normalized = path ? (path.startsWith('/') ? path : `/${path}`) : ''
  const forLocale = (loc: string) => `/${loc}${normalized}` || `/${loc}`

  const languages: Record<string, string> = {}
  for (const loc of routing.locales) languages[loc] = forLocale(loc)
  languages['x-default'] = forLocale(routing.defaultLocale)

  return {
    canonical: forLocale(locale),
    languages,
  }
}
