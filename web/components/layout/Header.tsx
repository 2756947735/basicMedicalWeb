import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import LocaleSwitcher from './LocaleSwitcher'

export default async function Header({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'nav' })
  const NAV_ITEMS = [
    { href: '/about', label: t('about') },
    { href: '/products/basic-glove', label: t('products'), hasDropdown: true },
    { href: '/news', label: t('news') },
    { href: '/contact', label: t('contact') },
  ]

  return (
    <>
      {/* Top gradient accent bar — blue→red, 4px */}
      <div
        className="h-1 w-full"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-topbar-start), var(--color-topbar-end))',
        }}
      />
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo/logo.webp"
              alt="BASIC Medical Logo"
              width={40}
              height={40}
              priority
            />
            <span className="text-xl font-bold tracking-tight text-black">BASIC</span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <nav className="flex items-center gap-10">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center text-[15px] font-medium text-gray-700 hover:text-[color:var(--color-brand-primary)] transition-colors"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <svg className="ml-1 w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </Link>
              ))}
            </nav>
            <LocaleSwitcher currentLocale={locale} />
          </div>

          <button
            aria-label="Open menu"
            className="md:hidden p-2 text-gray-700"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>
    </>
  )
}
