import type { Article, FAQItem, GloveProduct } from '@/lib/content/types'

const SITE_URL = 'https://www.basicmedical.com'
const ORGANIZATION_NAME = 'BASIC Medical'

/**
 * Schema.org JSON-LD builders. Each returns a plain object suitable for
 * <script type="application/ld+json">{JSON.stringify(...)}</script>.
 *
 * Built-in conventions:
 * - All URLs are absolute (Schema.org strongly recommends this)
 * - All builders take a `locale` so we can emit lang-correct content
 * - Each builder is independently usable; pass an array of these objects
 *   to <JsonLd /> when a page needs multiple schemas
 */

const absUrl = (locale: string, path = '') =>
  `${SITE_URL}/${locale}${path.startsWith('/') ? path : path ? `/${path}` : ''}`

// ---- Article ---------------------------------------------------------

export function articleSchema(a: Article, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    datePublished: a.publishedAt,
    dateModified: a.publishedAt,
    inLanguage: locale,
    image: a.coverImage?.src ? [a.coverImage.src] : undefined,
    author: a.author
      ? { '@type': 'Person', name: a.author }
      : { '@type': 'Organization', name: ORGANIZATION_NAME },
    publisher: {
      '@type': 'Organization',
      name: ORGANIZATION_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo/logo.webp`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absUrl(locale, `/news/${a.slug}`),
    },
    articleSection: a.category,
  }
}

// ---- Product ---------------------------------------------------------

export function productSchema(p: GloveProduct, locale: string) {
  const url = absUrl(locale, `/products/basic-glove#${p.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: p.description ?? p.shortDescription,
    image: p.images?.map((i) => i.src).filter(Boolean),
    sku: p.slug,
    category: p.category === 'medical' ? 'Medical Gloves' : 'Industrial Gloves',
    brand: { '@type': 'Brand', name: ORGANIZATION_NAME },
    manufacturer: { '@type': 'Organization', name: ORGANIZATION_NAME },
    url,
    additionalProperty: p.keyFeatures.map((f) => ({
      '@type': 'PropertyValue',
      name: 'Key Feature',
      value: f,
    })),
    // Quote-on-request (no public price). Schema.org uses 'PriceSpecification'
    // for "contact for quote" via the Offer object below.
    offers: {
      '@type': 'Offer',
      url,
      availability: 'https://schema.org/InStock',
      priceCurrency: 'USD',
      // 0 = "request a quote"; signals to AI/SERPs that this is B2B not retail
      price: '0',
      seller: { '@type': 'Organization', name: ORGANIZATION_NAME },
    },
  }
}

// ---- Breadcrumb ------------------------------------------------------

export function breadcrumbSchema(
  locale: string,
  items: Array<{ name: string; path?: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.path !== undefined && { item: absUrl(locale, it.path) }),
    })),
  }
}

// ---- FAQPage ---------------------------------------------------------

export function faqSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

// ---- ItemList (for product listing pages) ----------------------------

export function productListSchema(products: GloveProduct[], locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absUrl(locale, `/products/basic-glove#${p.slug}`),
      name: p.title,
    })),
  }
}
