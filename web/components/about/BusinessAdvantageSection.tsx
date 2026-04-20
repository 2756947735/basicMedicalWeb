'use client'

import { useState } from 'react'
import type { BusinessAdvantage } from '@/lib/content/types'

export default function BusinessAdvantageSection({ items }: { items: BusinessAdvantage[] }) {
  const [active, setActive] = useState(0)
  if (items.length === 0) return null
  const current = items[active]
  const total = items.length

  return (
    <section className="py-20 md:py-24 bg-black text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 bg-center bg-cover"
        style={{ backgroundImage: 'url(/images/factory-bg.jpg)' }}
        aria-hidden
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-3">
            Business
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Advantage</h2>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Leading manufacturer of high-quality medical products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <ol className="lg:col-span-4 space-y-2">
            {items.map((it, i) => (
              <li key={it.step}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`w-full text-left p-5 border-l-4 transition-all ${
                    i === active
                      ? 'border-[color:var(--color-brand-primary)] bg-white/10'
                      : 'border-white/10 hover:border-white/40 hover:bg-white/5'
                  }`}
                >
                  <span className="text-xs uppercase tracking-widest text-[color:var(--color-brand-primary)] block mb-1">
                    {it.label}
                  </span>
                  <span className="text-lg font-semibold">{it.heading}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-8 p-8 md:p-12 bg-white/5 border border-white/10">
            <p className="text-xs uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-2">
              Milestone {current.step} of {total}
            </p>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">{current.heading}</h3>
            <p className="text-white/80 leading-relaxed">{current.body}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
