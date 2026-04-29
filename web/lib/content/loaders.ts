// Async loaders. Sanity returns localized objects ({ en, zh }) for translatable
// fields; we extract the active locale at mapper time so components stay flat.

import { getLocale } from 'next-intl/server'
import { headers } from 'next/headers'
import {
  BUSINESS_ADVANTAGES_DATA,
  COMPANY_VALUES_DATA,
} from './data'
import { sanityFetch } from '@/lib/sanity/client'
import {
  allArticleSlugsQuery,
  allGloveSlugsQuery,
  articleBySlugQuery,
  articlesQuery,
  certificationsQuery,
  companyEntitiesQuery,
  factoriesQuery,
  factoryBySlugQuery,
  faqsQuery,
  gloveProductBySlugQuery,
  gloveProductsQuery,
  leadershipQuery,
} from '@/lib/sanity/queries'
import { convertPortableText } from './portable-text'
import type {
  Article,
  BusinessAdvantage,
  BusinessAdvantageData,
  Certification,
  CompanyEntity,
  Factory,
  FAQItem,
  GloveProduct,
  ImageRef,
  Leadership,
  Localized,
  Value,
  ValueData,
} from './types'
import type { Locale } from '@/lib/i18n/routing'

async function currentLocale(): Promise<Locale> {
  try {
    return (await getLocale()) as Locale
  } catch {
    return 'en'
  }
}

/**
 * Reads the visitor's geo-derived market from the x-bm-market header
 * set by proxy.ts. Defaults to 'global' when:
 *   - the header is absent (e.g. local dev without the middleware)
 *   - headers() throws (rare: outside a request context)
 *   - the value is unrecognised
 *
 * Used as $market parameter in MARKET_VISIBLE GROQ predicate.
 */
async function currentMarket(): Promise<string> {
  try {
    const h = await headers()
    const m = h.get('x-bm-market')
    if (m === 'vietnam' || m === 'indonesia' || m === 'global') return m
    return 'global'
  } catch {
    return 'global'
  }
}

// ----- Localized<T> accessor for Sanity objects -----
// Sanity returns { _type: 'localizedString', en: '...', zh: '...' } or nothing.
// This picks [locale] with fallback to EN and finally a static fallback.
function pick<T>(field: unknown, locale: Locale, fallback: T): T {
  if (!field) return fallback
  if (typeof field === 'object' && field !== null) {
    const obj = field as Record<string, unknown>
    const v = obj[locale] ?? obj.en
    return (v ?? fallback) as T
  }
  // Legacy rows still migrating may be plain strings
  return (field as unknown as T) ?? fallback
}

const sortBy = <T extends { displayOrder?: number }>(a: T, b: T) =>
  (a.displayOrder ?? 0) - (b.displayOrder ?? 0)

// ============================================================
// Sanity → public type mappers (locale-aware)
// ============================================================

type SanityImage = { src?: string; alt?: string } | undefined | null

function mapImage(img: SanityImage, fallbackAlt = ''): ImageRef | undefined {
  if (!img?.src) return undefined
  return { src: img.src, alt: img.alt ?? fallbackAlt }
}

function mapImages(arr: SanityImage[] | undefined | null, fallbackAlt = ''): ImageRef[] {
  return (arr ?? []).map((i) => mapImage(i, fallbackAlt)).filter((i): i is ImageRef => Boolean(i))
}

function mapFactory(s: any, locale: Locale): Factory {
  const name = pick<string>(s.name, locale, '')
  return {
    slug: s.slug,
    name,
    country: pick<string>(s.country, locale, ''),
    city: pick<string | undefined>(s.city, locale, undefined),
    address: pick<string | undefined>(s.address, locale, undefined),
    sizeM2: s.sizeM2,
    description: pick<string>(s.description, locale, ''),
    images: mapImages(s.images, name),
    departments: pick<string[]>(s.departments, locale, []),
    contactEmail: s.contactEmail,
    displayOrder: s.displayOrder,
  }
}

function mapCertification(s: any, locale: Locale): Certification {
  return {
    code: s.code,
    name: pick<string>(s.name, locale, s.code),
    description: pick<string | undefined>(s.description, locale, undefined),
    category: s.category,
  }
}

function mapLeadership(s: any, locale: Locale): Leadership {
  return {
    name: s.name,
    title: pick<string>(s.title, locale, ''),
    bio: pick<string>(s.bio, locale, ''),
    headshot: mapImage(s.headshot, s.name),
    education: s.education?.map((e: any) => ({
      degree: pick<string>(e.degree, locale, ''),
      institution: e.institution,
    })),
    pastRoles: s.pastRoles,
  }
}

function mapGloveProduct(s: any, locale: Locale): GloveProduct {
  const title = pick<string>(s.title, locale, '')
  return {
    slug: s.slug,
    title,
    category: s.category,
    shortDescription: pick<string | undefined>(s.shortDescription, locale, undefined),
    description: pick<string | undefined>(s.description, locale, undefined),
    keyFeatures: pick<string[]>(s.keyFeatures, locale, []),
    certifications: (s.certifications ?? []).map((c: any) => mapCertification(c, locale)),
    images: mapImages(s.images, title),
    specs: s.specs,
    ctaType: s.ctaType ?? 'request-quote',
    featured: s.featured,
    displayOrder: s.displayOrder,
  }
}

function mapFAQ(s: any, locale: Locale): FAQItem {
  return {
    question: pick<string>(s.question, locale, ''),
    answer: pick<string>(s.answer, locale, ''),
    group: s.group,
    displayOrder: s.displayOrder,
  }
}

function mapArticle(s: any, locale: Locale): Article {
  const body = pick<any[]>(s.body, locale, [])
  return {
    slug: s.slug,
    title: pick<string>(s.title, locale, ''),
    excerpt: pick<string | undefined>(s.excerpt, locale, undefined),
    category: s.category,
    author: pick<string | undefined>(s.author, locale, undefined),
    publishedAt: s.publishedAt ?? new Date().toISOString(),
    coverImage: mapImage(s.coverImage, s.title?.en ?? ''),
    body: convertPortableText(body),
    seo: s.seo
      ? {
          title: pick<string | undefined>(s.seo.title, locale, undefined),
          description: pick<string | undefined>(s.seo.description, locale, undefined),
        }
      : undefined,
  }
}

function mapCompanyEntity(s: any, locale: Locale): CompanyEntity {
  return {
    region: s.region,
    name: s.name,
    address: pick<string | undefined>(s.address, locale, undefined),
    email: s.email,
    displayOrder: s.displayOrder,
  }
}

// ============================================================
// Local-only resolvers
// ============================================================

// Local Localized<T> may not have every locale filled (editors backfill
// translations gradually). Falls back to English, which is required.
function localized<T>(field: { en: T } & Partial<Record<string, T>>, locale: Locale): T {
  return (field[locale] ?? field.en) as T
}

function resolveValue(v: ValueData, locale: Locale): Value {
  return {
    title: localized(v.title, locale),
    description: localized(v.description, locale),
    icon: v.icon,
  }
}

function resolveBusinessAdvantage(a: BusinessAdvantageData, locale: Locale): BusinessAdvantage {
  return {
    step: a.step,
    label: localized(a.label, locale),
    heading: localized(a.heading, locale),
    body: localized(a.body, locale),
    image: a.image,
  }
}

// ============================================================
// Public loaders
// ============================================================

export async function getFactories(): Promise<Factory[]> {
  const locale = await currentLocale()
  const docs = await sanityFetch<any[]>({ query: factoriesQuery, tags: ['factory'] })
  return (docs ?? []).map((d) => mapFactory(d, locale)).sort(sortBy)
}

export async function getFactoryBySlug(slug: string): Promise<Factory | null> {
  const locale = await currentLocale()
  const doc = await sanityFetch<any>({
    query: factoryBySlugQuery,
    params: { slug },
    tags: [`factory:${slug}`],
  })
  return doc ? mapFactory(doc, locale) : null
}

export async function getCertifications(): Promise<Certification[]> {
  const locale = await currentLocale()
  const docs = await sanityFetch<any[]>({ query: certificationsQuery, tags: ['certification'] })
  return (docs ?? []).map((d) => mapCertification(d, locale))
}

export async function getLeadership(): Promise<Leadership[]> {
  const locale = await currentLocale()
  const docs = await sanityFetch<any[]>({ query: leadershipQuery, tags: ['leadership'] })
  return (docs ?? []).map((d) => mapLeadership(d, locale))
}

export async function getFaqs(group?: FAQItem['group']): Promise<FAQItem[]> {
  const locale = await currentLocale()
  const groupFilter = group ? `&& group == "${group}"` : ''
  const query = faqsQuery.replace('$$GROUP_FILTER$$', groupFilter)
  const docs = await sanityFetch<any[]>({ query, tags: ['faq'] })
  return (docs ?? []).map((d) => mapFAQ(d, locale)).sort(sortBy)
}

export async function getGloveProducts(options?: {
  category?: 'medical' | 'non-medical'
  featuredOnly?: boolean
  limit?: number
}): Promise<GloveProduct[]> {
  const [locale, market] = await Promise.all([currentLocale(), currentMarket()])
  const filters: string[] = []
  if (options?.category) filters.push(`&& category == "${options.category}"`)
  if (options?.featuredOnly) filters.push('&& featured == true')
  const query = gloveProductsQuery.replace('$$FILTERS$$', filters.join(' '))
  const docs = await sanityFetch<any[]>({
    query,
    params: { market },
    tags: ['gloveProduct'],
  })
  let items = (docs ?? []).map((d) => mapGloveProduct(d, locale)).sort(sortBy)
  if (options?.limit) items = items.slice(0, options.limit)
  return items
}

export async function getGloveProductBySlug(slug: string): Promise<GloveProduct | null> {
  const locale = await currentLocale()
  const doc = await sanityFetch<any>({
    query: gloveProductBySlugQuery,
    params: { slug },
    tags: [`glove:${slug}`],
  })
  return doc ? mapGloveProduct(doc, locale) : null
}

export async function getCompanyEntities(): Promise<CompanyEntity[]> {
  const locale = await currentLocale()
  const docs = await sanityFetch<any[]>({ query: companyEntitiesQuery, tags: ['companyEntity'] })
  return (docs ?? []).map((d) => mapCompanyEntity(d, locale)).sort(sortBy)
}

export async function getArticles(options?: { limit?: number }): Promise<Article[]> {
  const [locale, market] = await Promise.all([currentLocale(), currentMarket()])
  const docs = await sanityFetch<any[]>({
    query: articlesQuery,
    params: { market },
    tags: ['article'],
  })
  const items = (docs ?? []).map((d) => mapArticle(d, locale))
  return options?.limit ? items.slice(0, options.limit) : items
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const locale = await currentLocale()
  const doc = await sanityFetch<any>({
    query: articleBySlugQuery,
    params: { slug },
    tags: [`article:${slug}`],
  })
  return doc ? mapArticle(doc, locale) : null
}

export async function getAllArticleSlugs(): Promise<string[]> {
  const slugs = await sanityFetch<string[]>({ query: allArticleSlugsQuery, tags: ['article'] })
  return slugs ?? []
}

export async function getAllGloveProductSlugs(): Promise<string[]> {
  const slugs = await sanityFetch<string[]>({ query: allGloveSlugsQuery, tags: ['gloveProduct'] })
  return slugs ?? []
}

export async function getValues(): Promise<Value[]> {
  const locale = await currentLocale()
  return COMPANY_VALUES_DATA.map((v) => resolveValue(v, locale))
}

export async function getBusinessAdvantages(): Promise<BusinessAdvantage[]> {
  const locale = await currentLocale()
  return [...BUSINESS_ADVANTAGES_DATA]
    .sort((a, b) => a.step - b.step)
    .map((a) => resolveBusinessAdvantage(a, locale))
}
