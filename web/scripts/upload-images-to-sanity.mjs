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
import { execFileSync } from 'node:child_process'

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

  // Glove Products — images[] (ported from old www.basicmedical.com)
  {
    docId: 'glove-disposable-nitrile-exam-gloves',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/disposable-nitrile-exam-gloves.webp',
    alt: 'Disposable Nitrile Exam Gloves',
  },
  {
    docId: 'glove-synguard-ultra-nitrile-exam',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/synguard-ultra-nitrile-exam-gloves.webp',
    alt: 'SYNGUARD Ultra Nitrile Exam Gloves',
  },
  {
    docId: 'glove-synguard-pro-nitrile-exam',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/synguard-pro-nitrile-exam-gloves.webp',
    alt: 'SYNGUARD Pro Nitrile Exam Gloves',
  },
  {
    docId: 'glove-biodegradable-nitrile',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/biodegradable-nitrile-gloves.webp',
    alt: 'Biodegradable Nitrile Gloves',
  },
  {
    docId: 'glove-accelerator-free-nitrile',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/nitrile-gloves-accelerator-free.webp',
    alt: 'Nitrile Gloves, Accelerator-Free',
  },
  {
    docId: 'glove-sterile-nitrile-exam',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/sterile-nitrile-exam-gloves.webp',
    alt: 'Sterile Nitrile Exam Gloves',
  },
  {
    docId: 'glove-synguard-nitrile-exam',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/sterile-nitrile-exam-gloves.webp',
    alt: 'Synguard Nitrile Exam Gloves',
  },
  {
    docId: 'glove-synguard-nitrile-chemo-grade',
    field: 'images',
    isArray: true,
    url: 'https://www.basicmedical.com/uploads/2025/08/01/sterile-nitrile-exam-gloves.webp',
    alt: 'Synguard Nitrile Exam Gloves (Chemo-Grade)',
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

async function uploadFromUrl(url) {
  // Node fetch has been unreliable in this env (DNS/TLS quirks hitting
  // outbound); shell out to curl which has proven stable.
  const buf = execFileSync('curl', ['-sSL', '--max-time', '30', url], {
    maxBuffer: 50 * 1024 * 1024,
  })
  if (!buf || buf.length < 100) throw new Error(`Fetch ${url} returned empty`)
  const filename = url.split('/').pop()
  const asset = await client.assets.upload('image', buf, { filename })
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
    try {
      if (!FORCE && (await alreadyHasValue(task.docId, task.field, task.isArray))) {
        console.log(`⏭  ${task.docId}.${task.field} already populated — skip`)
        skipped++
        continue
      }
      let assetId
      let source
      if (task.url) {
        assetId = await uploadFromUrl(task.url)
        source = task.url
      } else {
        const abs = join(WEB_DIR, task.file)
        assetId = await uploadFile(abs)
        source = task.file
      }
      await patchField(task.docId, task.field, assetId, task.alt, task.isArray)
      console.log(`✓  ${task.docId}.${task.field} ← ${source}`)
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
