/**
 * Unified event tracker — sends each event to both GA4 and PostHog so the
 * two platforms agree on counts. Safe to call from client components; on
 * the server or before gtag/posthog loaded it silently no-ops.
 *
 * Usage:
 *   import { track } from '@/lib/analytics/track'
 *   track('contact_form_submit', { form: 'homepage_cta' })
 */

type Props = Record<string, string | number | boolean | null | undefined>

// GA4's gtag fn signature is intentionally loose.
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gtag?: (...args: any[]) => void
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    posthog?: { capture?: (event: string, props?: Props) => void }
  }
}

export function track(event: string, props?: Props) {
  if (typeof window === 'undefined') return

  // GA4 — standard event API. Anything extra shows up as custom dimensions.
  try {
    window.gtag?.('event', event, props ?? {})
  } catch {
    // swallow — analytics must never break UX
  }

  // PostHog — its capture API is structurally identical.
  try {
    window.posthog?.capture?.(event, props)
  } catch {
    // swallow
  }
}
