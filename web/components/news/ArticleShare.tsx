'use client'

import { useState } from 'react'
import { track } from '@/lib/analytics/track'

const LABELS: Record<string, { share: string; copy: string; copied: string }> = {
  en: { share: 'SHARE', copy: 'Copy link', copied: 'Copied!' },
  zh: { share: '分享', copy: '复制链接', copied: '已复制' },
  vi: { share: 'CHIA SẺ', copy: 'Sao chép liên kết', copied: 'Đã sao chép' },
}

/**
 * Sticky right-rail social share. Each handler emits a track() event
 * so PostHog/GA can answer "which channel drives the most reshares".
 *
 * Why open share intents in window.open instead of <a target="_blank">:
 * mobile browsers (esp. iOS) treat raw <a> links as full-page nav for
 * intents, which loses the article context. window.open keeps the
 * reader on the article.
 */
export default function ArticleShare({
  title,
  locale,
}: {
  title: string
  locale: string
}) {
  const [copied, setCopied] = useState(false)
  const labels = LABELS[locale] ?? LABELS.en

  const url = typeof window !== 'undefined' ? window.location.href : ''

  const open = (channel: string, target: string) => {
    track('article_share', { channel, locale })
    window.open(target, '_blank', 'noopener,noreferrer,width=600,height=600')
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      track('article_share', { channel: 'copy_link', locale })
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard API blocked — silent fail, user sees no copied state */
    }
  }

  const enc = (s: string) => encodeURIComponent(s)

  return (
    <div className="text-sm">
      <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
        {labels.share}
      </p>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() =>
            open(
              'linkedin',
              `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
            )
          }
          className="inline-flex items-center gap-3 px-3 py-2 rounded border border-gray-200 hover:border-[color:var(--color-brand-primary)] hover:text-[color:var(--color-brand-primary)] transition-colors text-gray-700"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
          LinkedIn
        </button>
        <button
          type="button"
          onClick={() =>
            open(
              'twitter',
              `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`,
            )
          }
          className="inline-flex items-center gap-3 px-3 py-2 rounded border border-gray-200 hover:border-[color:var(--color-brand-primary)] hover:text-[color:var(--color-brand-primary)] transition-colors text-gray-700"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          X / Twitter
        </button>
        <button
          type="button"
          onClick={() =>
            open(
              'facebook',
              `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
            )
          }
          className="inline-flex items-center gap-3 px-3 py-2 rounded border border-gray-200 hover:border-[color:var(--color-brand-primary)] hover:text-[color:var(--color-brand-primary)] transition-colors text-gray-700"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
          </svg>
          Facebook
        </button>
        <button
          type="button"
          onClick={() =>
            open(
              'whatsapp',
              `https://api.whatsapp.com/send?text=${enc(title + ' ' + url)}`,
            )
          }
          className="inline-flex items-center gap-3 px-3 py-2 rounded border border-gray-200 hover:border-[color:var(--color-brand-primary)] hover:text-[color:var(--color-brand-primary)] transition-colors text-gray-700"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.55 5.298l-.999 3.648 3.738-.945zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          WhatsApp
        </button>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-3 px-3 py-2 rounded border border-gray-200 hover:border-[color:var(--color-brand-primary)] hover:text-[color:var(--color-brand-primary)] transition-colors text-gray-700"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z" />
          </svg>
          {copied ? labels.copied : labels.copy}
        </button>
      </div>
    </div>
  )
}
