'use client'

import { useTransition } from 'react'
import { usePathname, useRouter } from '@/lib/i18n/navigation'
import { useParams } from 'next/navigation'
import { routing } from '@/lib/i18n/routing'
import { track } from '@/lib/analytics/track'

const LABEL: Record<string, string> = {
  en: 'EN',
  zh: '中文',
  vi: 'Tiếng Việt',
}

export default function LocaleSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useParams()
  const [isPending, startTransition] = useTransition()

  const onChange = (next: string) => {
    if (next === currentLocale) return
    track('language_switch', { from: currentLocale, to: next })
    startTransition(() => {
      // @ts-expect-error — dynamic route params forwarded as-is
      router.replace({ pathname, params }, { locale: next })
    })
  }

  return (
    <div className="relative">
      <select
        aria-label="Language"
        disabled={isPending}
        value={currentLocale}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-transparent border border-gray-300 rounded pl-3 pr-8 py-1 text-sm font-medium text-gray-700 hover:border-[color:var(--color-brand-primary)] focus:outline-none focus:border-[color:var(--color-brand-primary)] cursor-pointer"
      >
        {routing.locales.map((loc) => (
          <option key={loc} value={loc}>
            {LABEL[loc] ?? loc.toUpperCase()}
          </option>
        ))}
      </select>
      <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
