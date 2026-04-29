/**
 * One-shot: stamp every existing gloveProduct + article with
 * markets: ['global'] so they remain visible to every visitor under
 * the new market-filter logic. Idempotent — skips docs that already
 * have markets set. Pass --force to overwrite.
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

const TOKEN = process.env.SANITY_API_TOKEN
if (!TOKEN) {
  console.error('Missing SANITY_API_TOKEN')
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

async function tagAll(type) {
  const docs = await client.fetch(`*[_type == "${type}"]{_id, markets}`)
  let tagged = 0,
    skipped = 0
  for (const doc of docs) {
    const has = Array.isArray(doc.markets) && doc.markets.length > 0
    if (has && !FORCE) {
      console.log(`⏭  ${doc._id} already has markets=${JSON.stringify(doc.markets)}`)
      skipped++
      continue
    }
    await client.patch(doc._id).set({ markets: ['global'] }).commit()
    console.log(`✓  ${doc._id} → markets: ['global']`)
    tagged++
  }
  return { tagged, skipped, total: docs.length }
}

;(async () => {
  console.log('Tagging gloveProduct...')
  const a = await tagAll('gloveProduct')
  console.log('Tagging article...')
  const b = await tagAll('article')
  console.log(
    `\nDone. Products: ${a.tagged}/${a.total} tagged, ${a.skipped} skipped. Articles: ${b.tagged}/${b.total} tagged, ${b.skipped} skipped.`,
  )
})().catch((err) => {
  console.error(err)
  process.exit(1)
})
