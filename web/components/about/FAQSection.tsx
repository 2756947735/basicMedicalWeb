'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import type { FAQItem } from '@/lib/content/types'

export default function FAQSection({ items }: { items: FAQItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const t = useTranslations('about')

  return (
    <section id="faq" className="py-16 lg:py-24 bg-[color:var(--color-bg-warm)]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-black">{t('faqTitle1')}</span>{' '}
            <span className="text-[color:var(--color-brand-primary)]">{t('faqTitle2')}</span>
          </h2>
          <p className="text-gray-600">{t('faqSubtitle')}</p>
        </div>

        <div className="space-y-3">
          {items.map((q, i) => {
            const open = openIdx === i
            return (
              <div key={i} className="bg-white border border-gray-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50"
                >
                  <span className="text-base md:text-lg font-semibold text-black pr-4">
                    {q.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                      open ? 'rotate-45 bg-[color:var(--color-brand-primary)] text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                {open && (
                  <div className="px-6 pb-5 text-gray-700 leading-relaxed border-t border-gray-100">
                    <div className="pt-4">{q.answer}</div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
