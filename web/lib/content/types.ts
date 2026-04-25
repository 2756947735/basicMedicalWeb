// Public (resolved) types — what components consume.
// Loaders read current locale via getLocale() and resolve Localized<T> → T internally.

import type { Locale } from '@/lib/i18n/routing'

// English is the canonical fallback (loader's `pick()` falls back to .en when
// a locale is missing). Other locales are optional so editors can backfill
// translations into Sanity / data.ts without TypeScript errors.
export type Localized<T> = { en: T } & Partial<Record<Exclude<Locale, 'en'>, T>>

export interface ImageRef {
  src: string
  alt?: string
  width?: number
  height?: number
}

export interface Certification {
  code: string
  name?: string
  description?: string
  category?: string
}

export interface GloveSpecs {
  material?: string
  thickness?: string
  weight?: string
  packaging?: string
  shelfLife?: string
  sizes?: string[]
}

export interface GloveProduct {
  slug: string
  title: string
  category: 'medical' | 'non-medical'
  shortDescription?: string
  description?: string
  keyFeatures: string[]
  certifications: Certification[]
  images: ImageRef[]
  specs?: GloveSpecs
  ctaType: 'request-quote' | 'contact'
  featured?: boolean
  displayOrder?: number
}

export interface Factory {
  slug: string
  name: string
  country: string
  city?: string
  address?: string
  sizeM2?: number
  description: string
  images: ImageRef[]
  departments: string[]
  contactEmail?: string
  displayOrder?: number
}

export interface Leadership {
  name: string
  title: string
  bio: string
  headshot?: ImageRef
  education?: Array<{ degree: string; institution: string }>
  pastRoles?: string[]
}

export interface Article {
  slug: string
  title: string
  excerpt?: string
  category?: string
  author?: string
  publishedAt: string
  coverImage?: ImageRef
  body: ArticleBlock[]
  seo?: { title?: string; description?: string }
}

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }

export interface FAQItem {
  question: string
  answer: string
  group?: 'product' | 'shipping' | 'oem' | 'general'
  displayOrder?: number
}

export interface HomeHero {
  eyebrow: string
  headline: string
  subtitle: string
  image?: ImageRef
  ctaText: string
  ctaLink: string
  displayOrder: number
}

export interface CompanyEntity {
  region: string
  name: string
  address?: string
  email?: string
  displayOrder?: number
}

export interface Value {
  title: string
  description: string
  icon?: string
}

export interface BusinessAdvantage {
  step: number
  label: string
  heading: string
  body: string
  image?: ImageRef
}

// ============================================================
// DATA variants (stored in data.ts with EN+ZH) — not exported publicly
// Loader resolves these to the flat types above.
// ============================================================

export interface CertificationData {
  code: string
  name?: Localized<string>
  description?: Localized<string>
  category?: string
}

export interface GloveProductData {
  slug: string
  title: Localized<string>
  category: 'medical' | 'non-medical'
  shortDescription?: Localized<string>
  description?: Localized<string>
  keyFeatures: Localized<string[]>
  certificationCodes: string[]
  images: ImageRef[]
  specs?: GloveSpecs
  ctaType: 'request-quote' | 'contact'
  featured?: boolean
  displayOrder?: number
}

export interface FactoryData {
  slug: string
  name: Localized<string>
  country: Localized<string>
  city?: Localized<string>
  address?: Localized<string>
  sizeM2?: number
  description: Localized<string>
  images: ImageRef[]
  departments: Localized<string[]>
  contactEmail?: string
  displayOrder?: number
}

export interface LeadershipData {
  name: string // proper noun, not localized
  title: Localized<string>
  bio: Localized<string>
  headshot?: ImageRef
  education?: Array<{ degree: Localized<string>; institution: string }>
  pastRoles?: string[]
}

export interface ArticleData {
  slug: string
  title: Localized<string>
  excerpt?: Localized<string>
  category?: string
  author?: Localized<string>
  publishedAt: string
  coverImage?: ImageRef
  body: Localized<ArticleBlock[]>
  seo?: { title?: Localized<string>; description?: Localized<string> }
}

export interface FAQItemData {
  question: Localized<string>
  answer: Localized<string>
  group?: 'product' | 'shipping' | 'oem' | 'general'
  displayOrder?: number
}

export interface ValueData {
  title: Localized<string>
  description: Localized<string>
  icon?: string
}

export interface BusinessAdvantageData {
  step: number
  label: Localized<string>
  heading: Localized<string>
  body: Localized<string>
  image?: ImageRef
}

export interface CompanyEntityData {
  region: string
  name: string
  address?: Localized<string>
  email?: string
  displayOrder?: number
}
