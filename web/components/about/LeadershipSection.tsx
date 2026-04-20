import { getTranslations } from 'next-intl/server'
import type { Leadership } from '@/lib/content/types'
import { imgSrc, imgAlt } from '@/lib/content/image'
import SplitHeading from './SplitHeading'

export default async function LeadershipSection({ leaders }: { leaders: Leadership[] }) {
  if (leaders.length === 0) return null
  const t = await getTranslations('about')

  return (
    <section id="leadership" className="py-16 lg:py-24 bg-[color:var(--color-bg-warm)]">
      <div className="max-w-7xl mx-auto px-6">
        <SplitHeading first={t('ourStoryPrefix')} second={t('ourLeadership')} />

        <div className="space-y-12">
          {leaders.map((l) => (
            <article key={l.name} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              <div className="md:col-span-1">
                <div
                  className="aspect-[3/4] bg-gray-200 bg-center bg-cover shadow-[var(--shadow-card)]"
                  style={{ backgroundImage: `url(${imgSrc(l.headshot)})` }}
                  role="img"
                  aria-label={imgAlt(l.headshot, l.name)}
                />
              </div>
              <div className="md:col-span-2">
                <h3 className="text-2xl md:text-3xl font-bold text-black mb-1">{l.name}</h3>
                <p className="text-[color:var(--color-brand-primary)] font-semibold mb-6 uppercase tracking-wider text-sm">
                  {l.title}
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">{l.bio}</p>

                {l.education && l.education.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-black mb-3">
                      {t('education')}
                    </h4>
                    <ul className="space-y-1">
                      {l.education.map((e, i) => (
                        <li key={i} className="text-sm text-gray-600">
                          <span className="font-semibold text-black">{e.degree}</span>,{' '}
                          {e.institution}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
