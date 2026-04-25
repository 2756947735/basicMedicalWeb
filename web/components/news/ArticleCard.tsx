import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import type { Article } from '@/lib/content/types'
import { imgSrc, imgAlt } from '@/lib/content/image'

const DATE_LOCALE: Record<string, string> = {
  zh: 'zh-CN',
  vi: 'vi-VN',
  en: 'en-US',
}
const NEWS_LABEL: Record<string, string> = {
  en: 'News',
  zh: '新闻',
  vi: 'Tin tức',
}

function formatDate(iso: string, locale: string) {
  const d = new Date(iso)
  return d.toLocaleDateString(DATE_LOCALE[locale] ?? 'en-US')
}

export default async function ArticleCard({
  article,
  layout = 'card',
}: {
  article: Article
  layout?: 'card' | 'wide'
}) {
  const locale = await getLocale()
  const t = await getTranslations('common')
  const newsLabel = NEWS_LABEL[locale] ?? 'News'
  if (layout === 'wide') {
    return (
      <Link
        href={`/news/${article.slug}`}
        className="group grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 hover:shadow-[var(--shadow-card-hover)] transition-shadow"
      >
        <div
          className="aspect-[16/10] bg-gray-200 bg-center bg-cover"
          style={{ backgroundImage: `url(${imgSrc(article.coverImage)})` }}
          role="img"
          aria-label={imgAlt(article.coverImage, article.title)}
        />
        <div className="md:col-span-2 flex flex-col">
          <div className="flex items-center gap-3 text-xs mb-3">
            <span className="px-2 py-1 bg-[color:var(--color-brand-primary)] text-white uppercase tracking-wider font-bold">
              {newsLabel}
            </span>
            <span className="text-gray-500">{formatDate(article.publishedAt, locale)}</span>
            {article.author && <span className="text-gray-500">· {article.author}</span>}
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-black mb-3 group-hover:text-[color:var(--color-brand-primary)] transition-colors">
            {article.title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
          <span className="mt-auto text-sm font-semibold text-[color:var(--color-brand-primary)]">
            {t('readMore')} →
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/news/${article.slug}`}
      className="group bg-white flex flex-col hover:shadow-[var(--shadow-card-hover)] transition-shadow overflow-hidden border border-gray-100"
    >
      <div
        className="aspect-[16/10] bg-gray-200 bg-center bg-cover"
        style={{ backgroundImage: `url(${imgSrc(article.coverImage)})` }}
        role="img"
        aria-label={imgAlt(article.coverImage, article.title)}
      />
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-3 text-xs mb-3">
          <span className="px-2 py-1 bg-[color:var(--color-brand-primary)] text-white uppercase tracking-wider font-bold">
            {newsLabel}
          </span>
          <span className="text-gray-500">{formatDate(article.publishedAt, locale)}</span>
        </div>
        <h3 className="text-lg font-bold text-black mb-2 group-hover:text-[color:var(--color-brand-primary)] transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-4">{article.excerpt}</p>
        {article.author && (
          <p className="mt-auto text-xs uppercase tracking-wider text-gray-500">{article.author}</p>
        )}
      </div>
    </Link>
  )
}
