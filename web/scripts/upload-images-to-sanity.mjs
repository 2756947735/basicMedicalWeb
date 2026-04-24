/**
 * One-shot: upload local images from web/public/images to Sanity as assets,
 * then patch the corresponding documents to reference them.
 *
 * Usage: cd web && pnpm exec node scripts/upload-images-to-sanity.mjs
 *
 * Idempotent: checks existing field before uploading. Pass --force to re-upload.
 */
import { createClient } from '@sanity/client'
import { createReadStream, readFileSync } from 'node:fs'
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

const TOKEN = process.env.SANITY_API_TOKEN
if (!TOKEN) {
  console.error('Missing SANITY_API_TOKEN in .env.local')
  process.exit(1)
}

const FORCE = process.argv.includes('--force')

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'oe2ukiu0',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-04-06',
  token: TOKEN,
  useCdn: false,
})

/**
 * Each task: upload image, then patch the document.
 * - For single-image fields (coverImage, headshot): setImage
 * - For images[] arrays: setImageArray (replaces the entire array with one item)
 */
const TASKS = [
  // Articles — coverImage
  {
    docId: 'article-black-nitrile-gloves-key-features-uses',
    field: 'coverImage',
    file: 'public/images/news/black-nitrile.webp',
    alt: 'Black nitrile gloves',
  },
  {
    docId: 'article-nitrile-gloves-vs-vinyl-gloves-which-is-right-for-you',
    field: 'coverImage',
    file: 'public/images/news/nitrile-vs-vinyl.webp',
    alt: 'Nitrile vs vinyl gloves',
  },
  {
    docId: 'article-understanding-medical-gloves-key-differences-between-exam-and-surgical-varieties',
    field: 'coverImage',
    file: 'public/images/news/sterile-nitrile.webp',
    alt: 'Sterile nitrile gloves',
  },

  // Factories — images[] (array of one)
  {
    docId: 'factory-vietnam',
    field: 'images',
    isArray: true,
    file: 'public/images/factory/vietnam.webp',
    alt: 'Vietnam factory',
  },
  {
    docId: 'factory-indonesia',
    field: 'images',
    isArray: true,
    file: 'public/images/factory/indonesia.jpg',
    alt: 'Indonesia factory',
  },

  // Leadership — headshot
  {
    docId: 'leader-andy-birken',
    field: 'headshot',
    file: 'public/images/about/founder.jpg',
    alt: 'Andy Birken',
  },
]

async function alreadyHasValue(docId, field, isArray) {
  const doc = await client.getDocument(docId)
  if (!doc) return false
  const v = doc[field]
  if (isArray) return Array.isArray(v) && v.length > 0
  return v && v.asset
}

async function uploadFile(absPath) {
  const filename = absPath.split(/[\\/]/).pop()
  const stream = createReadStream(absPath)
  const asset = await client.assets.upload('image', stream, { filename })
  return asset._id
}

async function patchField(docId, field, assetId, alt, isArray) {
  const imageValue = {
    _type: 'image',
    asset: { _type: 'reference', _ref: assetId },
    alt,
  }
  if (isArray) {
    await client.patch(docId).set({ [field]: [{ ...imageValue, _key: randomKey() }] }).commit()
  } else {
    await client.patch(docId).set({ [field]: imageValue }).commit()
  }
}

function randomKey() {
  return Math.random().toString(36).slice(2, 10)
}

async function run() {
  let uploaded = 0
  let skipped = 0
  let failed = 0

  for (const task of TASKS) {
    const abs = join(WEB_DIR, task.file)
    try {
      if (!FORCE && (await alreadyHasValue(task.docId, task.field, task.isArray))) {
        console.log(`⏭  ${task.docId}.${task.field} already populated — skip`)
        skipped++
        continue
      }
      const assetId = await uploadFile(abs)
      await patchField(task.docId, task.field, assetId, task.alt, task.isArray)
      console.log(`✓  ${task.docId}.${task.field} ← ${task.file}`)
      uploaded++
    } catch (err) {
      console.error(`✗  ${task.docId}.${task.field} FAILED:`, err?.message || err)
      failed++
    }
  }

  console.log(`\nDone. Uploaded: ${uploaded}, Skipped: ${skipped}, Failed: ${failed}`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
