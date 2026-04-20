import type { MetadataRoute } from 'next'
import { getAllArticleSlugs } from '@/lib/content/loaders'
import { routing } from '@/lib/i18n/routing'

const BASE_URL = 'https://www.basicmedical.com'

const STATIC_PATHS: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }> = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/products', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/products/basic-glove', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/news', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const build = (path: string, locale: string) => `${BASE_URL}/${locale}${path}`

  const alternates = (path: string) => ({
    languages: Object.fromEntries(routing.locales.map((l) => [l, build(path, l)])),
  })

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.flatMap((p) =>
    routing.locales.map((locale) => ({
      url: build(p.path, locale),
      lastModified: now,
      priority: p.priority,
      changeFrequency: p.changeFrequency,
      alternates: alternates(p.path),
    }))
  )

  const slugs = await getAllArticleSlugs()
  const articleEntries: MetadataRoute.Sitemap = slugs.flatMap((slug) =>
    routing.locales.map((locale) => ({
      url: build(`/news/${slug}`, locale),
      lastModified: now,
      priority: 0.6,
      changeFrequency: 'monthly' as const,
      alternates: alternates(`/news/${slug}`),
    }))
  )

  return [...staticEntries, ...articleEntries]
}
