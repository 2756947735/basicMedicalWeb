import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import type { Factory } from '@/lib/content/types'
import { imgSrc, imgAlt } from '@/lib/content/image'

export default async function FactoriesSection({ factories }: { factories: Factory[] }) {
  const t = await getTranslations('common')
  return (
    <section className="py-16 lg:py-24 bg-[color:var(--color-bg-warm)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {factories.map((f) => (
            <article
              key={f.slug}
              className="rounded-lg bg-white shadow-[var(--shadow-card)] overflow-hidden"
            >
              <div className="relative aspect-[8/3] bg-gray-100">
                <Image
                  src={imgSrc(f.images[0])}
                  alt={imgAlt(f.images[0], f.name)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-black mb-3">{f.name}</h3>
                <p className="flex items-center text-sm text-[color:var(--color-brand-primary)] font-medium mb-4">
                  <svg className="w-4 h-4 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {f.city ? `${f.city}, ${f.country}` : f.country}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">{f.description}</p>
                <Link
                  href={`/contact#${f.slug}`}
                  className="inline-flex items-center rounded-md border border-[color:var(--color-brand-primary)] text-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary)] hover:text-white text-sm font-medium px-4 py-2 transition-colors"
                >
                  {t('learnMore')}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
