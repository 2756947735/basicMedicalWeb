'use client'

import { useEffect } from 'react'

// Updates <html lang="..."> client-side so RTL/LTR + screen readers match the route locale.
// Root layout sets a default of "en"; this client-side override kicks in on hydration.
export default function HtmlLang({ locale }: { locale: string }) {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
  }, [locale])
  return null
}
