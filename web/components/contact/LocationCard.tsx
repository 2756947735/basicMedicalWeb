import { getTranslations, getLocale } from 'next-intl/server'
import type { Factory } from '@/lib/content/types'
import TrackedContactLink from '@/components/analytics/TrackedContactLink'

export default async function LocationCard({ factory }: { factory: Factory }) {
  const tCommon = await getTranslations('common')
  const locale = await getLocale()
  return (
    <article
      id={factory.slug}
      className="bg-white shadow-[var(--shadow-card)] border-t-4 border-[color:var(--color-brand-primary)] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[520px]">
        {/* Left — info column */}
        <div className="p-10 md:p-12 lg:p-14 flex flex-col justify-center">
          <header className="mb-6">
            <h3 className="text-2xl md:text-3xl font-bold text-black mb-2">
              BASIC {factory.country}
            </h3>
            <p className="text-sm text-gray-600">
              {factory.country === 'Vietnam'
                ? {
                    en: 'Primary manufacturing facility specializing in medical gloves',
                    zh: '核心医用手套制造基地',
                    vi: 'Cơ sở sản xuất chính chuyên về găng tay y tế',
                  }[locale] ??
                  'Primary manufacturing facility specializing in medical gloves'
                : {
                    en: 'Flagship medical glove manufacturing center',
                    zh: '旗舰医用手套制造中心',
                    vi: 'Trung tâm sản xuất găng tay y tế chủ lực',
                  }[locale] ?? 'Flagship medical glove manufacturing center'}
            </p>
          </header>

          <div className="space-y-4 text-sm text-gray-700">
            {factory.address && (
              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-[color:var(--color-brand-primary)] mt-0.5 flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>{factory.address}</span>
              </div>
            )}

            {factory.contactEmail && (
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[color:var(--color-brand-primary)] flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <TrackedContactLink
                  href={`mailto:${factory.contactEmail}`}
                  channel="email"
                  location={`contact_location_${factory.slug}`}
                  className="text-[color:var(--color-brand-primary)] hover:underline"
                >
                  {factory.contactEmail}
                </TrackedContactLink>
              </div>
            )}

            {factory.sizeM2 && (
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[color:var(--color-brand-primary)] flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                  />
                </svg>
                <span>
                  {factory.sizeM2.toLocaleString()} m²
                  {{ zh: ' 生产基地', vi: ' nhà máy', en: ' facility' }[locale] ??
                    ' facility'}
                </span>
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs uppercase tracking-wider font-bold text-gray-500 mb-3">
              {tCommon('departments')}
            </p>
            <div className="flex flex-wrap gap-2">
              {factory.departments.map((d) => (
                <span
                  key={d}
                  className="text-xs px-3 py-1 bg-[color:var(--color-bg-light)] text-gray-700"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — full-height map column. min-h ensures the map has
          * presence on tall content (Indonesia card has many departments)
          * and stays large on mobile where it stacks below the info. */}
        {factory.address && (
          <div className="bg-gray-100 min-h-[420px] lg:min-h-full">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(factory.address)}&output=embed`}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${factory.country} factory location`}
              className="border-0 w-full h-full block"
            />
          </div>
        )}
      </div>
    </article>
  )
}
