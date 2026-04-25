import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import PageHeader from '@/components/about/PageHeader'
import SkuCard from '@/components/product/SkuCard'
import { getCertifications, getGloveProducts } from '@/lib/content/loaders'
import { buildAlternates } from '@/lib/seo/alternates'
import {
  breadcrumbSchema,
  productListSchema,
  productSchema,
} from '@/lib/seo/jsonld'
import { JsonLd } from '@/components/seo/JsonLd'
import type { Locale } from '@/lib/i18n/routing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'products' })
  return {
    title: t('basicGlovePageTitle'),
    description: t('basicGloveSeoDescription'),
    alternates: buildAlternates(locale as Locale, '/products/basic-glove'),
  }
}

export default async function BasicGlovePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [products, certifications, t, tNav] = await Promise.all([
    getGloveProducts({ category: 'medical' }),
    getCertifications(),
    getTranslations('products'),
    getTranslations('nav'),
  ])

  return (
    <>
      <JsonLd data={productListSchema(products, locale)} />
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: 'Home', path: '' },
          { name: tNav('products'), path: '/products' },
          { name: 'Glove OEM', path: '/products/basic-glove' },
        ])}
      />
      {products.map((p) => (
        <JsonLd key={p.slug} data={productSchema(p, locale)} />
      ))}
      <PageHeader
        title={t('basicGlovePageTitle')}
        subtitle={t('basicGlovePageSubtitle')}
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { href: '/products', label: tNav('products') },
          { label: 'Glove OEM' },
        ]}
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-3">
              {t('medicalNitrile')}
            </p>
            <h2 className="text-3xl font-bold text-black mb-3">{t('medicalNitrileDesc')}</h2>
            <p className="text-gray-600">
              {products.length}
              {{ zh: ' 款 SKU', vi: ' SKU', en: ' SKUs' }[locale] ?? ' SKUs'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <SkuCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section id="oemServices" className="py-20 md:py-24 bg-[color:var(--color-bg-subtle)]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-3">
            OEM Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">{t('oemTitle')}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-10 max-w-3xl mx-auto">
            {t('oemDesc')}
          </p>
          <Link
            href="/contact#sendMessage"
            className="inline-flex items-center px-8 py-3 bg-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary-hover)] text-white font-semibold transition-colors"
          >
            {t('oemCta')}
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-3">
              {t('complianceEyebrow')}
            </p>
            <h2 className="text-3xl font-bold text-black">{t('complianceTitle')}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {certifications.map((c) => (
              <div
                key={c.code}
                className="p-4 border border-gray-200 hover:border-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-bg-light)] transition-colors"
              >
                <p className="font-mono font-bold text-sm text-[color:var(--color-brand-primary)]">
                  {c.code}
                </p>
                {c.name && <p className="text-xs text-gray-600 mt-1 line-clamp-2">{c.name}</p>}
                {c.category && (
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 mt-2">
                    {c.category}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
