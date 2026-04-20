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

  async rewrites() {
    return [
      { source: '/about.html', destination: '/en/about' },
      { source: '/contact.html', destination: '/en/contact' },
      { source: '/news.html', destination: '/en/news' },
      { source: '/products.html', destination: '/en/products' },
    ]
  },
}

export default withNextIntl(nextConfig)
