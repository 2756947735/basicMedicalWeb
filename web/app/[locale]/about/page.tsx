import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import PageHeader from '@/components/about/PageHeader'
import StorySection from '@/components/about/StorySection'
import LeadershipSection from '@/components/about/LeadershipSection'
import ValuesSection from '@/components/about/ValuesSection'
import BusinessAdvantageSection from '@/components/about/BusinessAdvantageSection'
import FAQSection from '@/components/about/FAQSection'
import {
  getBusinessAdvantages,
  getFaqs,
  getLeadership,
  getValues,
} from '@/lib/content/loaders'
import { buildAlternates } from '@/lib/seo/alternates'
import { breadcrumbSchema, faqSchema } from '@/lib/seo/jsonld'
import { JsonLd } from '@/components/seo/JsonLd'
import type { Locale } from '@/lib/i18n/routing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })
  return {
    title: t('pageTitle'),
    description: t('seoDescription'),
    alternates: buildAlternates(locale as Locale, '/about'),
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [leaders, values, advantages, faqs, t, tNav] = await Promise.all([
    getLeadership(),
    getValues(),
    getBusinessAdvantages(),
    getFaqs(),
    getTranslations('about'),
    getTranslations('nav'),
  ])

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: 'Home', path: '' },
          { name: tNav('about'), path: '/about' },
        ])}
      />
      <PageHeader
        title={t('pageTitle')}
        subtitle={t('pageSubtitle')}
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: tNav('about') }]}
      />
      <StorySection />
      <LeadershipSection leaders={leaders} />
      <ValuesSection values={values} />
      <BusinessAdvantageSection items={advantages} />
      <FAQSection items={faqs} />
    </>
  )
}
