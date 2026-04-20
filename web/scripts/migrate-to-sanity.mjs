/**
 * Migration: push full bilingual data from lib/content/data.ts → Sanity.
 *
 * Usage: cd web && pnpm exec tsx scripts/migrate-to-sanity.mjs
 *
 * Idempotent (createOrReplace with stable _id values).
 * Pushes {en, zh} objects matching the localizedString/Text/StringArray/Blocks
 * object types defined in sanity/schemas/localized.ts.
 */
import { createClient } from '@sanity/client'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const WEB_DIR = resolve(__dirname, '..')

function loadEnv() {
  try {
    const env = readFileSync(join(WEB_DIR, '.env.local'), 'utf-8')
    for (const line of env.split('\n')) {
      const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/)
      if (m) process.env[m[1]] = m[2].trim()
    }
  } catch {}
}
loadEnv()

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'oe2ukiu0'
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const TOKEN = process.env.SANITY_API_TOKEN

if (!TOKEN) {
  console.error('Missing SANITY_API_TOKEN in .env.local')
  process.exit(1)
}

const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: '2026-04-06',
  token: TOKEN,
  useCdn: false,
})

const data = await import('../lib/content/data.ts')

const {
  CERTIFICATIONS_DATA,
  FACTORIES_DATA,
  LEADERSHIP_DATA,
  GLOVE_PRODUCTS_DATA,
  FAQS_DATA,
  ARTICLES_DATA,
  COMPANY_ENTITIES_DATA,
} = data

// ============================================================
// Helpers
// ============================================================

const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function loc(field, type) {
  if (!field || typeof field !== 'object' || !('en' in field)) return undefined
  return { _type: type, ...field }
}

function randomKey() {
  return Math.random().toString(36).slice(2, 10)
}

function articleBlocksToPT(blocks) {
  return (blocks ?? []).flatMap((b) => {
    if (b.type === 'h2' || b.type === 'h3') {
      return [
        {
          _type: 'block',
          _key: randomKey(),
          style: b.type,
          markDefs: [],
          children: [{ _type: 'span', _key: randomKey(), text: b.text, marks: [] }],
        },
      ]
    }
    if (b.type === 'ul') {
      return b.items.map((it) => ({
        _type: 'block',
        _key: randomKey(),
        style: 'normal',
        listItem: 'bullet',
        level: 1,
        markDefs: [],
        children: [{ _type: 'span', _key: randomKey(), text: it, marks: [] }],
      }))
    }
    return [
      {
        _type: 'block',
        _key: randomKey(),
        style: 'normal',
        markDefs: [],
        children: [{ _type: 'span', _key: randomKey(), text: b.text, marks: [] }],
      },
    ]
  })
}

function locBlocks(field) {
  if (!field?.en) return undefined
  return {
    _type: 'localizedBlocks',
    en: articleBlocksToPT(field.en),
    zh: articleBlocksToPT(field.zh),
  }
}

// ============================================================
// Build documents
// ============================================================

const documents = []

// Certifications
const certMap = new Map()
for (const c of CERTIFICATIONS_DATA) {
  const _id = `cert-${slugify(c.code)}`
  certMap.set(c.code, _id)
  documents.push({
    _id,
    _type: 'certification',
    code: c.code,
    name: loc(c.name, 'localizedString'),
    description: loc(c.description, 'localizedText'),
    category: c.category,
  })
}

// Factories
for (const f of FACTORIES_DATA) {
  documents.push({
    _id: `factory-${f.slug}`,
    _type: 'factory',
    name: loc(f.name, 'localizedString'),
    slug: { _type: 'slug', current: f.slug },
    country: loc(f.country, 'localizedString'),
    city: loc(f.city, 'localizedString'),
    address: loc(f.address, 'localizedText'),
    sizeM2: f.sizeM2,
    description: loc(f.description, 'localizedText'),
    departments: loc(f.departments, 'localizedStringArray'),
    contactEmail: f.contactEmail,
    displayOrder: f.displayOrder,
  })
}

// Leadership
for (const l of LEADERSHIP_DATA) {
  documents.push({
    _id: `leader-${slugify(l.name)}`,
    _type: 'leadership',
    name: l.name,
    title: loc(l.title, 'localizedString'),
    bio: loc(l.bio, 'localizedText'),
    education: l.education?.map((e) => ({
      _type: 'object',
      _key: randomKey(),
      degree: loc(e.degree, 'localizedString'),
      institution: e.institution,
    })),
    pastRoles: l.pastRoles,
    displayOrder: 1,
  })
}

// Glove products
for (const p of GLOVE_PRODUCTS_DATA) {
  documents.push({
    _id: `glove-${p.slug}`,
    _type: 'gloveProduct',
    title: loc(p.title, 'localizedString'),
    slug: { _type: 'slug', current: p.slug },
    category: p.category,
    shortDescription: loc(p.shortDescription, 'localizedText'),
    description: loc(p.description, 'localizedText'),
    keyFeatures: loc(p.keyFeatures, 'localizedStringArray'),
    certifications: p.certificationCodes
      .map((code) => certMap.get(code))
      .filter(Boolean)
      .map((_ref) => ({ _type: 'reference', _key: randomKey(), _ref })),
    ctaType: p.ctaType,
    featured: p.featured,
    displayOrder: p.displayOrder,
    legacyPath: p.legacyPath,
  })
}

// FAQs
for (const f of FAQS_DATA) {
  documents.push({
    _id: `faq-${slugify(f.question.en).slice(0, 50)}`,
    _type: 'faq',
    question: loc(f.question, 'localizedString'),
    answer: loc(f.answer, 'localizedText'),
    group: f.group,
    displayOrder: f.displayOrder,
  })
}

// Articles
for (const a of ARTICLES_DATA) {
  documents.push({
    _id: `article-${a.slug}`,
    _type: 'article',
    title: loc(a.title, 'localizedString'),
    slug: { _type: 'slug', current: a.slug },
    excerpt: loc(a.excerpt, 'localizedText'),
    category: a.category,
    author: loc(a.author, 'localizedString'),
    publishedAt: a.publishedAt,
    body: locBlocks(a.body),
  })
}

// Company entities
for (const e of COMPANY_ENTITIES_DATA) {
  documents.push({
    _id: `entity-${slugify(e.region)}`,
    _type: 'companyEntity',
    region: e.region,
    name: e.name,
    address: loc(e.address, 'localizedText'),
    email: e.email,
    displayOrder: e.displayOrder,
  })
}

// ============================================================
// Push
// ============================================================

console.log(`\nMigrating ${documents.length} bilingual documents to ${PROJECT_ID}/${DATASET}...\n`)

let ok = 0
let failed = 0

for (const doc of documents) {
  try {
    await client.createOrReplace(doc)
    console.log(`  ✓ ${doc._type.padEnd(18)} ${doc._id}`)
    ok++
  } catch (err) {
    console.error(`  ✗ ${doc._type.padEnd(18)} ${doc._id} — ${err.message}`)
    failed++
  }
}

console.log(`\nDone. ${ok} succeeded, ${failed} failed.\n`)
console.log(`Refresh http://localhost:4400/studio — every field now has EN + 中文 tabs`)
