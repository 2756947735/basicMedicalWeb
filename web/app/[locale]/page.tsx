import { setRequestLocale } from 'next-intl/server'
import HeroCarousel from '@/components/home/HeroCarousel'
import AboutSection from '@/components/home/AboutSection'
import FactoriesSection from '@/components/home/FactoriesSection'
import ProductsSection from '@/components/home/ProductsSection'
import NewsSection from '@/components/home/NewsSection'
import ContactCTASection from '@/components/home/ContactCTASection'
import { getArticles, getFactories } from '@/lib/content/loaders'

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
