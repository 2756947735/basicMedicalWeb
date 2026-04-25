'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { track } from '@/lib/analytics/track'

const SLIDES = [
  {
    eyebrowKey: 'slide1Eyebrow',
    headlineKey: 'slide1Headline',
    subtitleKey: 'slide1Subtitle',
    image: '/images/hero/slide-1.webp',
  },
  {
    eyebrowKey: 'slide2Eyebrow',
    headlineKey: 'slide2Headline',
    subtitleKey: 'slide2Subtitle',
    image: '/images/hero/slide-2.webp',
  },
] as const

export default function HeroCarousel() {
  const t = useTranslations('home.hero')
  const tCommon = useTranslations('common')
  const [idx, setIdx] = useState(0)
  const total = SLIDES.length

  useEffect(() => {
    if (total <= 1) return
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 6000)
    return () => clearInterval(t)
  }, [total])

  const go = (dir: 1 | -1) => setIdx((i) => (i + dir + total) % total)

  return (
    <section
      id="introduction"
      className="relative h-[600px] lg:h-[700px] overflow-hidden"
    >
      {SLIDES.map((s, i) => (
        <div
          key={i}
          aria-hidden={i !== idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === idx ? 'opacity-100' : 'opacity-0'}`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${s.image})`,
            }}
            role="img"
            aria-label={t(s.headlineKey)}
          />
          <div className="relative z-10 h-full flex items-center justify-center">
            <div className="text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
              <p className="text-lg sm:text-xl text-gray-200 mb-4 font-medium">
                {t(s.eyebrowKey)}
              </p>
              {/* Only the first slide gets an <h1>; secondary slides use <h2>
                * to keep the page-level heading hierarchy SEO-clean (one H1
                * per page). Both slides remain visually identical. */}
              {i === 0 ? (
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  {t(s.headlineKey)}
                </h1>
              ) : (
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  {t(s.headlineKey)}
                </h2>
              )}
              <p className="text-base sm:text-lg text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed">
                {t(s.subtitleKey)}
              </p>
              <Link
                href="/products/basic-glove"
                onClick={() =>
                  track('cta_click', {
                    location: 'hero_carousel',
                    destination: '/products/basic-glove',
                    slide_index: i,
                  })
                }
                className="inline-flex items-center rounded-md bg-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary-hover)] text-white px-8 py-3 text-base font-medium transition-colors"
              >
                {tCommon('viewGloveProducts')}
                <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
