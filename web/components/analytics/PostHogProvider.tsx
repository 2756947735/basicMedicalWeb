'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, Suspense } from 'react'
import posthog from 'posthog-js'

const UTM_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const

export function PostHogProvider({
  children,
  apiKey,
  apiHost,
  uiHost,
}: {
  children: React.ReactNode
  apiKey: string
  // apiHost is now a same-origin reverse-proxy path (e.g. "/ingest"), not a
  // PostHog absolute URL. The reverse proxy is declared in next.config.ts so
  // ad-blockers that block *.posthog.com don't silently drop 20-30% of traffic.
  apiHost: string
  // uiHost is the PostHog dashboard origin, used so in-app links keep pointing
  // at the real cloud URL even though the tracker talks to us via /ingest.
  uiHost: string
}) {
  useEffect(() => {
    posthog.init(apiKey, {
      api_host: apiHost,
      ui_host: uiHost,
      // Manual pageview below — routing handled by App Router.
      capture_pageview: false,
      capture_pageleave: true,
      // Keep autocapture explicit for clarity (library default is also true).
      autocapture: true,
      // Web Vitals (LCP / FID / CLS / INP / TTFB).
      capture_performance: true,
      // Auto-report unhandled JS errors + Promise rejections.
      capture_exceptions: true,
      // Don't create Person profiles for anonymous visitors — keeps the People
      // panel clean so only real leads (who hit posthog.identify after form
      // submit) appear as persons. Anonymous events are still captured.
      person_profiles: 'identified_only',
    })

    // First-visit attribution: stamp UTM + original referrer onto the person
    // properties exactly once. `register_once` is a no-op on repeat visits.
    try {
      const params = new URLSearchParams(window.location.search)
      const utm: Record<string, string> = {}
      for (const k of UTM_PARAMS) {
        const v = params.get(k)
        if (v) utm[k] = v
      }
      if (Object.keys(utm).length > 0) {
        posthog.register_once(utm)
      }
      if (
        document.referrer &&
        !document.referrer.includes(window.location.hostname)
      ) {
        posthog.register_once({ $initial_referrer: document.referrer })
      }
    } catch {
      // Referrer/UTM extraction must never break render.
    }
  }, [apiKey, apiHost, uiHost])

  return (
    <>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
      {children}
    </>
  )
}

function PageViewTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!pathname) return
    const query = searchParams?.toString()
    const url = window.origin + pathname + (query ? `?${query}` : '')
    posthog.capture('$pageview', { $current_url: url })
  }, [pathname, searchParams])

  return null
}
