import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'

export default async function NotFound() {
  const t = await getTranslations('notFound')
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="text-center max-w-xl px-6">
        <p className="text-sm font-bold uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-4">
          {t('eyebrow')}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-black">{t('title')}</h1>
        <p className="text-gray-600 mb-10">{t('body')}</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary-hover)] text-white font-semibold transition-colors"
          >
            {t('home')}
          </Link>
          <Link
            href="/products/basic-glove"
            className="px-6 py-3 border border-[color:var(--color-brand-primary)] text-[color:var(--color-brand-primary)] font-semibold hover:bg-[color:var(--color-brand-primary)] hover:text-white transition-colors"
          >
            {t('browseProducts')}
          </Link>
        </div>
      </div>
    </div>
  )
}
