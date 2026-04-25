import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import PageHeader from '@/components/about/PageHeader'
import ArticleCard from '@/components/news/ArticleCard'
import { getArticles } from '@/lib/content/loaders'
import { buildAlternates } from '@/lib/seo/alternates'
import type { Locale } from '@/lib/i18n/routing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'news' })
  return {
    title: t('pageTitle'),
    description: t('seoDescription'),
    alternates: buildAlternates(locale as Locale, '/news'),
  }
}

export default async function NewsListPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [articles, t, tNav] = await Promise.all([
    getArticles(),
    getTranslations('news'),
    getTranslations('nav'),
  ])

  return (
    <>
      <PageHeader
        title={t('pageTitle')}
        subtitle={t('pageSubtitle')}
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: tNav('news') }]}
      />

      <section className="py-16 md:py-20 bg-[color:var(--color-bg-subtle)]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-6">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} layout="wide" />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
