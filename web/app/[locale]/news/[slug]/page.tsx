import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import ArticleBody from '@/components/news/ArticleBody'
import ArticleCard from '@/components/news/ArticleCard'
import { imgSrc, imgAlt } from '@/lib/content/image'
import { routing, type Locale } from '@/lib/i18n/routing'
import {
  getAllArticleSlugs,
  getArticleBySlug,
  getArticles,
} from '@/lib/content/loaders'
import { buildAlternates } from '@/lib/seo/alternates'
import { articleSchema, breadcrumbSchema } from '@/lib/seo/jsonld'
import { JsonLd } from '@/components/seo/JsonLd'
import ArticleToc from '@/components/news/ArticleToc'
import ArticleShare from '@/components/news/ArticleShare'
import ArticleCtaCard from '@/components/news/ArticleCtaCard'
import ReadingProgress from '@/components/news/ReadingProgress'
import { extractToc } from '@/lib/news/article-utils'

type Params = Promise<{ slug: string; locale: string }>

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs()
  const combos: { locale: string; slug: string }[] = []
  for (const locale of routing.locales) {
    for (const slug of slugs) combos.push({ locale, slug })
  }
  return combos
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  const a = await getArticleBySlug(slug)
  if (!a) return {}
  return {
    title: a.seo?.title ?? a.title,
    description: a.seo?.description ?? a.excerpt,
    alternates: buildAlternates(locale as Locale, `/news/${slug}`),
  }
}

const DATE_LOCALE: Record<string, string> = {
  zh: 'zh-CN',
  vi: 'vi-VN',
  en: 'en-US',
}

function formatDate(iso: string, locale: string) {
  const d = new Date(iso)
  return d.toLocaleDateString(DATE_LOCALE[locale] ?? 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function ArticleDetailPage({ params }: { params: Params }) {
  const { slug, locale } = await params
  setRequestLocale(locale)

  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  const [allArticles, t, tNav] = await Promise.all([
    getArticles(),
    getTranslations('news'),
    getTranslations('nav'),
  ])
  const related = allArticles.filter((a) => a.slug !== slug).slice(0, 2)
  const NEWS_LABEL: Record<string, string> = {
    en: 'News',
    zh: '新闻',
    vi: 'Tin tức',
  }
  const newsLabel = NEWS_LABEL[locale] ?? 'News'
  const toc = extractToc(article.body)

  return (
    <>
      <ReadingProgress />
      <JsonLd data={articleSchema(article, locale)} />
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: 'Home', path: '' },
          { name: tNav('news'), path: '/news' },
          { name: article.title, path: `/news/${article.slug}` },
        ])}
      />
      <header className="bg-gradient-to-b from-gray-900 to-black text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2 text-white/30">/</span>
            <Link href="/news" className="hover:text-white">
              {tNav('news')}
            </Link>
            <span className="mx-2 text-white/30">/</span>
            <span className="text-white/80">Article</span>
          </nav>
          <div className="flex items-center gap-3 text-xs mb-5">
            <span className="px-2 py-1 bg-[color:var(--color-brand-primary)] text-white uppercase tracking-wider font-bold">
              {newsLabel}
            </span>
            <span className="text-white/70">{formatDate(article.publishedAt, locale)}</span>
            {article.author && <span className="text-white/70">· {article.author}</span>}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="mt-5 text-lg text-white/80 leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>
          )}
        </div>
      </header>

      {article.coverImage && (
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-6 -mt-10 md:-mt-12">
            <div
              className="aspect-[16/9] bg-gray-200 bg-center bg-cover shadow-[var(--shadow-card)] max-w-4xl mx-auto"
              style={{ backgroundImage: `url(${imgSrc(article.coverImage)})` }}
              role="img"
              aria-label={imgAlt(article.coverImage, article.title)}
            />
          </div>
        </div>
      )}

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left rail — TOC, sticky on desktop. Hidden on mobile/tablet. */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24">
                <ArticleToc items={toc} locale={locale} />
              </div>
            </aside>

            {/* Center — article body */}
            <article className="lg:col-span-6">
              <ArticleBody blocks={article.body} />

              {/* Mobile/tablet share + CTA — show inline below body since
                * the right rail is hidden at this breakpoint */}
              <div className="lg:hidden mt-12 space-y-8">
                <ArticleShare title={article.title} locale={locale} />
                <ArticleCtaCard locale={locale} />
              </div>

              <div className="mt-16 pt-10 border-t border-gray-200">
                <Link
                  href="/news"
                  className="inline-flex items-center text-sm font-semibold text-[color:var(--color-brand-primary)] hover:text-[color:var(--color-brand-primary-hover)]"
                >
                  {t('backToAll')}
                </Link>
              </div>
            </article>

            {/* Right rail — share + CTA, sticky on desktop, hidden on mobile */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24 space-y-6">
                <ArticleShare title={article.title} locale={locale} />
                <ArticleCtaCard locale={locale} />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-[color:var(--color-bg-subtle)]">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-black mb-8">{t('relatedTitle')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
