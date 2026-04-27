'use client'

import { useEffect, useState } from 'react'
import { Link } from '@/lib/i18n/navigation'
import LocaleSwitcher from './LocaleSwitcher'

type NavItem = { href: string; label: string }

/**
 * Mobile-only nav drawer. Shows the hamburger trigger on small screens
 * (the desktop nav at md+ is rendered inline in Header.tsx).
 *
 * Behaviour:
 * - Hamburger toggles a slide-down panel that overlays the page below
 *   the sticky header
 * - Clicking any link closes the panel (so the destination page renders
 *   without the menu still on screen)
 * - Pressing Esc closes the panel (a11y)
 * - Body scroll is locked while the panel is open so users can't
 *   accidentally scroll the underlying page on touch
 */
export default function MobileMenu({
  items,
  currentLocale,
}: {
  items: NavItem[]
  currentLocale: string
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        className="md:hidden p-2 text-gray-700 -mr-2"
      >
        {open ? (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6L18 18M6 18L18 6" strokeLinecap="round" />
          </svg>
        ) : (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {/* Backdrop — closes on tap. Hidden on md+ via class. */}
      {open && (
        <div
          aria-hidden
          onClick={() => setOpen(false)}
          className="md:hidden fixed inset-0 top-[68px] z-40 bg-black/40"
        />
      )}

      {/* Panel — slides down from the header. The 68px offset = 64px
        * sticky header + 4px top accent bar. */}
      <div
        id="mobile-nav-panel"
        className={`md:hidden fixed left-0 right-0 top-[68px] z-50 bg-white border-t border-gray-100 shadow-lg transition-transform duration-200 ease-out ${
          open ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <nav className="px-6 py-4 flex flex-col">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium text-gray-800 hover:text-[color:var(--color-brand-primary)] border-b border-gray-100 last:border-b-0 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4">
            <LocaleSwitcher currentLocale={currentLocale} />
          </div>
        </nav>
      </div>
    </>
  )
}
