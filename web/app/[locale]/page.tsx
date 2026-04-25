import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import HeroCarousel from '@/components/home/HeroCarousel'
import AboutSection from '@/components/home/AboutSection'
import FactoriesSection from '@/components/home/FactoriesSection'
import ProductsSection from '@/components/home/ProductsSection'
import NewsSection from '@/components/home/NewsSection'
import ContactCTASection from '@/components/home/ContactCTASection'
import { getArticles, getFactories } from '@/lib/content/loaders'
import { buildAlternates } from '@/lib/seo/alternates'
import type { Locale } from '@/lib/i18n/routing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  return {
    title: t('seoTitle'),
    description: t('seoDescription'),
    alternates: buildAlternates(locale as Locale, ''),
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [factories, articles] = await Promise.all([
    getFactories(),
    getArticles({ limit: 3 }),
  ])

  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <FactoriesSection factories={factories} />
      <ProductsSection />
      <NewsSection articles={articles} />
      <ContactCTASection />
    </>
  )
}
