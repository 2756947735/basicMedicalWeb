import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'

export default async function ProductsSection() {
  const t = await getTranslations('home.products')
  const tCommon = await getTranslations('common')

  const CATEGORIES = [
    {
      name: t('medicalTitle'),
      description: t('medicalDesc'),
      features: t.raw('medicalFeatures') as string[],
      href: '/products/basic-glove',
      image: '/images/products/medical-gloves-hero.webp',
    },
    {
      name: t('nonMedicalTitle'),
      description: t('nonMedicalDesc'),
      features: t.raw('nonMedicalFeatures') as string[],
      href: '/products/basic-glove',
      image: '/images/products/non-medical-gloves-hero.webp',
    },
  ]

  return (
    <section id="Products" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-black mb-4">
            {t('title')}
          </h2>
          <p className="text-base md:text-lg text-gray-600">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat) => (
            <article key={cat.name} className="flex flex-col">
              <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-6 bg-gray-100">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-black mb-3">{cat.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{cat.description}</p>
              <ul className="space-y-2 mb-6">
                {cat.features.map((f) => (
                  <li key={f} className="flex items-center text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-[color:var(--color-brand-primary)] rounded-full mr-3 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={cat.href}
                className="inline-flex self-start items-center rounded-md bg-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary-hover)] text-white px-6 py-2.5 text-sm font-medium transition-colors"
              >
                {tCommon('viewProducts')}
                <svg className="ml-1.5 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
