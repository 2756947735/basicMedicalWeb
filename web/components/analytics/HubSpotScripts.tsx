'use client'

import Script from 'next/script'

/**
 * HubSpot script bootstrapping:
 *
 * 1. Tracking script (hs-scripts) — visitor identification, page-view
 *    analytics, and the chat widget if a Chatflow is published.
 *    Routed to the NA2 datacenter host because the BASIC Medical portal
 *    (245996233) lives there. NA1 / EU1 hosts would silently fail.
 *
 * 2. Forms embed v2 (hsforms) — enables `hbspt.forms.create({...})` for
 *    embedded form rendering. We don't use this for the main contact form
 *    (that posts via the Submissions API), but the script is required for
 *    HubSpot Pop-up Forms / Lead Flows configured in the dashboard, and
 *    for any future form rendered via HubSpot's hosted iframe.
 *
 * The `hsforms:ready` window event broadcasts once on script load so any
 * downstream React component that wants to mount an embedded form can wait
 * for it (otherwise components that mount before the script loads would
 * silently no-op). Guarded by a window flag so React Strict Mode's double
 * invocation doesn't fire two events.
 *
 * Both scripts use Next.js's afterInteractive strategy — they don't block
 * first paint and don't fight the React hydration phase.
 */
export default function HubSpotScripts({
  portalId,
  scriptHost,
}: {
  portalId: string
  /** e.g. "js-na2.hs-scripts.com" — see lib/i18n/routing.ts comment for region map */
  scriptHost: string
}) {
  return (
    <>
      <Script
        id="hs-tracking-script"
        src={`https://${scriptHost}/${portalId}.js`}
        strategy="afterInteractive"
      />
      <Script
        id="hs-forms-script"
        src="https://js-na2.hsforms.net/forms/embed/v2.js"
        strategy="afterInteractive"
        onLoad={() => {
          const w = window as unknown as { __HS_FORMS_READY_DISPATCHED?: boolean }
          if (w.__HS_FORMS_READY_DISPATCHED) return
          w.__HS_FORMS_READY_DISPATCHED = true
          window.dispatchEvent(new Event('hsforms:ready'))
        }}
      />
    </>
  )
}
