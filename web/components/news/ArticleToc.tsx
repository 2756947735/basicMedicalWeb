'use client'

import { useEffect, useState } from 'react'
import type { TocItem } from '@/lib/news/article-utils'

const TOC_LABEL: Record<string, string> = {
  en: 'CONTENTS',
  zh: '目录',
  vi: 'MỤC LỤC',
}

/**
 * Sticky left-rail table of contents.
 *
 * Active-section highlight uses IntersectionObserver — whichever h2/h3
 * is closest to the top of the viewport gets the brand-red bar. Falls
 * back gracefully on browsers without the API (no highlight, plain
 * link list still works).
 */
export default function ArticleToc({
  items,
  locale,
}: {
  items: TocItem[]
  locale: string
}) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    const headings = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => el !== null)
    if (headings.length === 0) return

    // Track which headings are currently in the upper portion of the viewport.
    // The first one in document order wins.
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const firstVisible = items.find((it) => visible.has(it.id))
        if (firstVisible) setActiveId(firstVisible.id)
      },
      // Top band of the viewport — heading enters when its top crosses
      // 80px below the sticky header, leaves when scrolled past 50% mark.
      { rootMargin: '-80px 0px -50% 0px' }
    )

    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  const label = TOC_LABEL[locale] ?? TOC_LABEL.en

  return (
    <nav aria-label={label} className="text-sm">
      <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
        {label}
      </p>
      <ul className="space-y-1 border-l border-gray-200">
        {items.map((it) => (
          <li
            key={it.id}
            className={it.level === 3 ? 'ml-4' : ''}
          >
            <a
              href={`#${it.id}`}
              className={`block py-1.5 -ml-px pl-4 border-l-2 transition-colors ${
                activeId === it.id
                  ? 'border-[color:var(--color-brand-primary)] text-[color:var(--color-brand-primary)] font-semibold'
                  : 'border-transparent text-gray-600 hover:text-black hover:border-gray-300'
              }`}
            >
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
