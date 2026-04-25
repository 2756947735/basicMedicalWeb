import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts')

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  images: {
    qualities: [75, 85, 90, 95, 100],
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'www.basicmedical.com' },
    ],
  },

  // PostHog reverse-proxy needs this — otherwise Next.js auto-redirects
  // /ingest to /ingest/ and breaks the analytics fetch.
  skipTrailingSlashRedirect: true,

  async rewrites() {
    return [
      // Legacy .html landing pages (kept for external links pointing at the
      // old static build).
      { source: '/about.html', destination: '/en/about' },
      { source: '/contact.html', destination: '/en/contact' },
      { source: '/news.html', destination: '/en/news' },
      { source: '/products.html', destination: '/en/products' },

      // PostHog reverse proxy — avoids ad-blocker false positives on
      // us.i.posthog.com. Must be declared in this order (static before
      // catch-all).
      {
        source: '/ingest/static/:path*',
        destination: 'https://us-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/flags',
        destination: 'https://us.i.posthog.com/flags',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://us.i.posthog.com/:path*',
      },
    ]
  },

  // Permanent 301s from legacy non-prefixed URLs → locale-prefixed URLs.
  // These fire BEFORE next-intl's middleware (which would 307), so external
  // links and cached search results transfer their SEO weight cleanly.
  async redirects() {
    const paths = [
      '/about',
      '/contact',
      '/news',
      '/privacy',
      '/products',
      '/products/basic-glove',
    ]
    const staticRedirects = paths.map((p) => ({
      source: p,
      destination: `/en${p}`,
      permanent: true,
    }))
    return [
      ...staticRedirects,
      // Dynamic news article slugs
      {
        source: '/news/:slug',
        destination: '/en/news/:slug',
        permanent: true,
      },
    ]
  },
}

export default withNextIntl(nextConfig)
