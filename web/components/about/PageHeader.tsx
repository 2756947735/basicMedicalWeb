import Link from 'next/link'

type Crumb = { href?: string; label: string }

export default function PageHeader({
  title,
  subtitle,
  breadcrumbs,
}: {
  title: string
  subtitle?: string
  breadcrumbs?: Crumb[]
}) {
  return (
    <>
      {/* Red diagonal pattern header */}
      <header className="bg-red-diagonal text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{title}</h1>
          {subtitle && (
            <p className="text-base md:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </header>

      {/* Breadcrumb bar (light gray) */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="bg-gray-50 border-b border-gray-200 text-sm"
        >
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-gray-600">
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                {i === 0 && (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                )}
                {b.href ? (
                  <Link href={b.href} className="hover:text-[color:var(--color-brand-primary)]">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-black font-medium">{b.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <svg className="w-3 h-3 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            ))}
          </div>
        </nav>
      )}
    </>
  )
}
