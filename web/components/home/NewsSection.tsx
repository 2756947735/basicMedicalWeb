import Image from 'next/image'
import { getTranslations, getLocale } from 'next-intl/server'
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

export default async function NewsSection({ articles }: { articles: Article[] }) {
  const t = await getTranslations('home.news')
  const tCommon = await getTranslations('common')
  const locale = await getLocale()

  return (
    <section className="py-16 lg:py-24 bg-[color:var(--color-bg-warm)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between mb-12 flex-wrap gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-black mb-3">
              {t('title')}
            </h2>
            <p className="text-base text-gray-600">{t('subtitle')}</p>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center rounded-md border border-[color:var(--color-brand-primary)] text-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary)] hover:text-white px-4 py-2 text-sm font-medium transition-colors"
          >
            {tCommon('viewAllNews')}
            <svg className="ml-1.5 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/news/${a.slug}`}
              className="group rounded-lg bg-white overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow"
            >
              <div className="relative aspect-[16/10] bg-gray-100">
                <Image
                  src={imgSrc(a.coverImage)}
                  alt={imgAlt(a.coverImage, a.title)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[color:var(--color-brand-primary)]">
                    {NEWS_LABEL[locale] ?? 'News'}
                  </span>
                  <span className="inline-flex items-center text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {formatDate(a.publishedAt, locale)}
                  </span>
                </div>
                <h3 className="text-base font-bold text-black mb-3 group-hover:text-[color:var(--color-brand-primary)] transition-colors line-clamp-2 leading-snug">
                  {a.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
