import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import PageHeader from '@/components/about/PageHeader'
import LocationCard from '@/components/contact/LocationCard'
import ContactForm from '@/components/contact/ContactForm'
import { getFactories } from '@/lib/content/loaders'
import { buildAlternates } from '@/lib/seo/alternates'
import type { Locale } from '@/lib/i18n/routing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })
  return {
    title: t('pageTitle'),
    description: t('seoDescription'),
    alternates: buildAlternates(locale as Locale, '/contact'),
  }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [factories, t, tNav] = await Promise.all([
    getFactories(),
    getTranslations('contact'),
    getTranslations('nav'),
  ])

  return (
    <>
      <PageHeader
        title={t('pageTitle')}
        subtitle={t('pageSubtitle')}
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: tNav('contact') }]}
      />

      <section id="Location" className="py-20 md:py-24 bg-[color:var(--color-bg-subtle)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-3">
              {t('locationEyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black">{t('locationTitle')}</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {factories.map((f) => (
              <LocationCard key={f.slug} factory={f} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
