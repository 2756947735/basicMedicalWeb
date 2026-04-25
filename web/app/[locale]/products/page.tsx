import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import PageHeader from '@/components/about/PageHeader'
import { buildAlternates } from '@/lib/seo/alternates'
import type { Locale } from '@/lib/i18n/routing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'products' })
  return {
    title: t('pageTitle'),
    description: t('seoDescription'),
    alternates: buildAlternates(locale as Locale, '/products'),
  }
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [t, tNav, tFooter] = await Promise.all([
    getTranslations('products'),
    getTranslations('nav'),
    getTranslations('footer.link'),
  ])

  const PRODUCT_LINES_DESC: Record<string, string> = {
    en: 'Our flagship line of medical-grade nitrile examination gloves, including SYNGUARD, biodegradable, accelerator-free, and sterile variants. 8+ SKUs.',
    zh: '我们的旗舰医用丁腈检查手套系列，包含 SYNGUARD、可生物降解、无促进剂与灭菌多个版本。8+ SKU。',
    vi: 'Dòng găng tay khám nitrile y tế hàng đầu của chúng tôi, bao gồm các phiên bản SYNGUARD, phân hủy sinh học, không xúc tác và vô trùng. 8+ SKU.',
  }
  const BROWSE_SKUS_LABEL: Record<string, string> = {
    en: 'Browse SKUs →',
    zh: '浏览 SKU →',
    vi: 'Xem SKU →',
  }

  const PRODUCT_LINES = [
    {
      href: '/products/basic-glove',
      title: tFooter('basicGlove'),
      description: PRODUCT_LINES_DESC[locale] ?? PRODUCT_LINES_DESC.en,
      image: '/images/products/medical-gloves-hero.webp',
    },
  ]

  return (
    <>
      <PageHeader
        title={t('pageTitle')}
        subtitle={t('pageSubtitle')}
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: tNav('products') }]}
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCT_LINES.map((line) => (
              <Link
                key={line.href}
                href={line.href}
                className="group bg-[color:var(--color-bg-light)] hover:shadow-[var(--shadow-card-hover)] transition-shadow overflow-hidden flex flex-col"
              >
                <div
                  className="aspect-[16/9] bg-gray-200 bg-center bg-cover"
                  style={{ backgroundImage: `url(${line.image})` }}
                  role="img"
                  aria-label={line.title}
                />
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-black mb-3 group-hover:text-[color:var(--color-brand-primary)] transition-colors">
                    {line.title}
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed mb-6">{line.description}</p>
                  <span className="mt-auto inline-flex items-center text-sm font-semibold text-[color:var(--color-brand-primary)]">
                    {BROWSE_SKUS_LABEL[locale] ?? 'Browse SKUs →'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
