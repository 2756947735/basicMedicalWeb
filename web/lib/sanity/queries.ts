// GROQ queries — kept terse. Each loader in lib/content/loaders.ts wraps these.

// Market visibility predicate: a content doc is visible to the current
// visitor when (a) its markets array is empty/undefined (legacy /
// uncategorised — defaults to global visibility), OR (b) its markets
// list contains the visitor's market, OR (c) it's flagged 'global'
// (which is shorthand for "show to everyone"). $market is supplied by
// the loader from the x-bm-market header set by proxy.ts.
//
// Detail-page queries (gloveProductBySlug, articleBySlug) intentionally
// skip this filter: deep-linked URLs must not 404 just because a
// visitor's IP doesn't match the doc's market — search engines and
// shared links would break. Filtering happens only on listing pages
// and homepage modules.
const MARKET_VISIBLE = `(!defined(markets) || count(markets) == 0 || $market in markets || "global" in markets)`

export const factoriesQuery = /* groq */ `
  *[_type == "factory"] | order(displayOrder asc, _createdAt asc) {
    _id,
    name,
    "slug": slug.current,
    country,
    city,
    address,
    sizeM2,
    description,
    "images": images[]{ "src": asset->url, "alt": alt },
    departments,
    contactEmail,
    displayOrder
  }
`

export const factoryBySlugQuery = /* groq */ `
  *[_type == "factory" && slug.current == $slug][0] {
    _id, name, "slug": slug.current, country, city, address, sizeM2, description,
    "images": images[]{ "src": asset->url, "alt": alt },
    departments, contactEmail, displayOrder
  }
`

export const certificationsQuery = /* groq */ `
  *[_type == "certification"] | order(category asc, code asc) {
    _id, code, name, description, category
  }
`

export const leadershipQuery = /* groq */ `
  *[_type == "leadership"] | order(displayOrder asc, _createdAt asc) {
    _id,
    name,
    title,
    bio,
    "headshot": headshot{ "src": asset->url, "alt": alt },
    education,
    pastRoles,
    displayOrder
  }
`

export const faqsQuery = /* groq */ `
  *[_type == "faq" $$GROUP_FILTER$$] | order(displayOrder asc, _createdAt asc) {
    _id, question, answer, group, displayOrder
  }
`

export const gloveProductsQuery = /* groq */ `
  *[_type == "gloveProduct" && ${MARKET_VISIBLE} $$FILTERS$$] | order(displayOrder asc, _createdAt asc) {
    _id,
    title,
    "slug": slug.current,
    category,
    shortDescription,
    description,
    keyFeatures,
    "certifications": certifications[]->{ _id, code, name, description, category },
    "images": images[]{ "src": asset->url, "alt": alt },
    specs,
    ctaType,
    featured,
    displayOrder
  }
`

export const gloveProductBySlugQuery = /* groq */ `
  *[_type == "gloveProduct" && slug.current == $slug][0] {
    _id, title, "slug": slug.current, category, shortDescription, description, keyFeatures,
    "certifications": certifications[]->{ _id, code, name, description, category },
    "images": images[]{ "src": asset->url, "alt": alt },
    specs, ctaType, featured, displayOrder
  }
`

export const allGloveSlugsQuery = /* groq */ `
  *[_type == "gloveProduct" && defined(slug.current)].slug.current
`

// Articles support a scheduledFor field — when set, the article is hidden
// from public queries until that datetime passes. Field empty = always
// visible. Studio-side queries are not affected (Studio uses its own
// dataset connection without these GROQ filters), so editors can still
// preview / edit scheduled posts.
const ARTICLE_VISIBLE = `(!defined(scheduledFor) || scheduledFor <= now())`

export const articlesQuery = /* groq */ `
  *[_type == "article" && ${ARTICLE_VISIBLE} && ${MARKET_VISIBLE}] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    author,
    publishedAt,
    "coverImage": coverImage{ "src": asset->url, "alt": alt },
    body,
    seo
  }
`

export const articleBySlugQuery = /* groq */ `
  *[_type == "article" && slug.current == $slug && ${ARTICLE_VISIBLE}][0] {
    _id, title, "slug": slug.current, excerpt, category, author, publishedAt,
    "coverImage": coverImage{ "src": asset->url, "alt": alt },
    body, seo
  }
`

export const allArticleSlugsQuery = /* groq */ `
  *[_type == "article" && defined(slug.current) && ${ARTICLE_VISIBLE}].slug.current
`

export const companyEntitiesQuery = /* groq */ `
  *[_type == "companyEntity"] | order(displayOrder asc) {
    _id, region, name, address, email, displayOrder
  }
`
