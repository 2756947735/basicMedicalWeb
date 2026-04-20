import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'zh'],
  defaultLocale: 'en',
  // Prefix-based routing: /en/... and /zh/...
  // "as-needed" would hide /en but complicates hreflang, so we always prefix.
  localePrefix: 'always',
})

export type Locale = (typeof routing.locales)[number]
