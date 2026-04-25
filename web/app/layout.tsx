import type { Metadata } from 'next'
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'
import { PostHogProvider } from '@/components/analytics/PostHogProvider'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'BASIC Medical — Medical Solutions & Disposable Gloves Manufacturer',
    template: '%s | BASIC Medical',
  },
  description:
    'Professional manufacturer of disposable gloves and supplier of medical consumables, delivering high-quality medical gloves and products to meet the safety and quality needs of healthcare providers worldwide.',
  metadataBase: new URL('https://www.basicmedical.com'),
  openGraph: {
    siteName: 'BASIC Medical',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const enableThirdParty =
    process.env.NODE_ENV === 'production' ||
    process.env.NEXT_PUBLIC_ENABLE_THIRD_PARTY_IN_DEV === 'true'
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-TNGPR8KJ'
  const gaId = process.env.NEXT_PUBLIC_GA_ID || 'G-765NWHXRN8'
  const hubspotPortalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || '245996233'
  const hubspotScriptHost =
    process.env.NEXT_PUBLIC_HUBSPOT_SCRIPT_HOST || 'js-na2.hs-scripts.com'
  const posthogKey =
    process.env.NEXT_PUBLIC_POSTHOG_KEY ||
    'phc_uvqdZBA5vFizQuDXD8fz4KWxHcKLQfp3Uccvvyy3rjAA'
  // Same-origin reverse-proxy path, declared in next.config.ts.
  const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST || '/ingest'
  const posthogUiHost =
    process.env.NEXT_PUBLIC_POSTHOG_UI_HOST || 'https://us.posthog.com'

  const content = enableThirdParty ? (
    <PostHogProvider
      apiKey={posthogKey}
      apiHost={posthogHost}
      uiHost={posthogUiHost}
    >
      {children}
    </PostHogProvider>
  ) : (
    children
  )

  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased">
        {content}

        {enableThirdParty && (
          <>
            <GoogleTagManager gtmId={gtmId} />
            <GoogleAnalytics gaId={gaId} />
            <script
              src={`//${hubspotScriptHost}/${hubspotPortalId}.js`}
              async
              defer
            />
          </>
        )}
      </body>
    </html>
  )
}
