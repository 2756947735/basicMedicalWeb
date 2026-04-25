import type { MetadataRoute } from 'next'

// Each rule object becomes one `User-agent: ...` group in robots.txt.
// Listing AI crawlers explicitly (in addition to the wildcard *) is the
// idiomatic way to signal "yes, you're welcome here" — some bots only
// look at the most-specific group that matches their UA.
export default function robots(): MetadataRoute.Robots {
  const sharedDisallow = ['/studio/', '/api/']

  return {
    rules: [
      // Default: every crawler can index the public site.
      { userAgent: '*', allow: '/', disallow: sharedDisallow },

      // Search engines — explicit groups (helps with crawl budget hints).
      { userAgent: 'Googlebot', allow: '/', disallow: sharedDisallow },
      { userAgent: 'Bingbot', allow: '/', disallow: sharedDisallow },

      // Generative-AI crawlers — explicit allow so the bots know they're
      // not stumbling into a robots-restricted property. This is the
      // current best practice for getting cited in AI Overviews,
      // ChatGPT search, Claude search, Perplexity, etc.
      { userAgent: 'GPTBot', allow: '/', disallow: sharedDisallow },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: sharedDisallow },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: sharedDisallow },
      { userAgent: 'ClaudeBot', allow: '/', disallow: sharedDisallow },
      { userAgent: 'Claude-Web', allow: '/', disallow: sharedDisallow },
      { userAgent: 'PerplexityBot', allow: '/', disallow: sharedDisallow },
      { userAgent: 'Perplexity-User', allow: '/', disallow: sharedDisallow },
      { userAgent: 'Google-Extended', allow: '/', disallow: sharedDisallow },
      { userAgent: 'Applebot-Extended', allow: '/', disallow: sharedDisallow },
      { userAgent: 'CCBot', allow: '/', disallow: sharedDisallow },
    ],
    sitemap: 'https://www.basicmedical.com/sitemap.xml',
  }
}
