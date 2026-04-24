import Image from 'next/image'
import type { BusinessAdvantage } from '@/lib/content/types'
import { imgSrc, imgAlt } from '@/lib/content/image'

export default function BusinessAdvantageSection({ items }: { items: BusinessAdvantage[] }) {
  if (items.length === 0) return null
  const total = items.length

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            BUSINESS{' '}
            <span className="text-[color:var(--color-brand-primary)]">ADVANTAGE</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Leading manufacturer of high-quality medical products.
          </p>
        </div>

        <div className="relative">
          {/* vertical timeline spine */}
          <span
            aria-hidden
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 hidden lg:block"
          />

          <ol className="space-y-16 lg:space-y-24">
            {items.map((it, i) => {
              const imageOnLeft = i % 2 === 0
              return (
                <li key={it.step} className="relative">
                  {/* timeline dot */}
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[color:var(--color-brand-primary)] border-4 border-white shadow hidden lg:block z-10"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* image */}
                    <div
                      className={`relative rounded-lg overflow-hidden shadow-[var(--shadow-card)] ${
                        imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="aspect-[4/3] relative">
                        <Image
                          src={imgSrc(it.image)}
                          alt={imgAlt(it.image, it.heading)}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                      <span className="absolute top-4 left-4 inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-white bg-[color:var(--color-brand-primary)]">
                        {it.label}
                      </span>
                    </div>

                    {/* text card */}
                    <div
                      className={`bg-white ${
                        imageOnLeft ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8'
                      }`}
                    >
                      <div className="p-6 md:p-8 rounded-lg border border-gray-100 shadow-[var(--shadow-card)]">
                        <h3 className="text-2xl md:text-3xl font-bold text-[color:var(--color-brand-primary)] mb-4">
                          {it.heading}
                        </h3>
                        <p className="text-gray-700 leading-relaxed mb-6">{it.body}</p>
                        <p className="flex items-center gap-2 text-xs text-gray-500">
                          <span
                            aria-hidden
                            className="w-2 h-2 rounded-full bg-[color:var(--color-brand-primary)]"
                          />
                          Milestone {it.step} of {total}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
