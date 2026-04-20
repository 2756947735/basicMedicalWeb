import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import type { GloveProduct } from '@/lib/content/types'
import { imgSrc, imgAlt } from '@/lib/content/image'

export default async function SkuCard({ product }: { product: GloveProduct }) {
  const t = await getTranslations('common')
  return (
    <article className="bg-white border border-gray-200 hover:shadow-[var(--shadow-card-hover)] hover:border-[color:var(--color-brand-primary)]/30 transition-all overflow-hidden flex flex-col">
      <div
        className="aspect-[4/3] bg-gray-100 bg-center bg-cover relative"
        style={{ backgroundImage: `url(${imgSrc(product.images[0])})` }}
        role="img"
        aria-label={imgAlt(product.images[0], product.title)}
      >
        {product.featured && (
          <span className="absolute top-3 left-3 px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-[color:var(--color-brand-primary)] text-white">
            Featured
          </span>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-black mb-2 leading-snug">{product.title}</h3>
        {product.shortDescription && (
          <p className="text-sm text-gray-600 leading-relaxed mb-4">{product.shortDescription}</p>
        )}

        {product.keyFeatures.length > 0 && (
          <div className="mb-4">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
              {t('keyFeatures')}
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {product.keyFeatures.map((f) => (
                <li
                  key={f}
                  className="text-xs px-2 py-0.5 bg-[color:var(--color-bg-light)] text-gray-700 border border-gray-200"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {product.certifications.length > 0 && (
          <div className="mb-5">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
              {t('certifications')}
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {product.certifications.map((c) => (
                <li
                  key={c.code}
                  title={c.name}
                  className="text-[11px] px-2 py-0.5 border border-[color:var(--color-brand-primary)]/30 text-[color:var(--color-brand-primary)] font-mono"
                >
                  {c.code}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          href={`/contact#sendMessage?product=${product.slug}`}
          className="mt-auto inline-flex items-center justify-center px-4 py-2.5 bg-[color:var(--color-brand-dark)] hover:bg-[color:var(--color-brand-primary)] text-white text-sm font-semibold transition-colors"
        >
          {product.ctaType === 'request-quote' ? t('requestQuote') : t('contact')}
          <svg className="ml-1.5 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </article>
  )
}
