import {
  getArticles,
  getCertifications,
  getFactories,
  getGloveProducts,
} from '@/lib/content/loaders'

const BASE = 'https://www.basicmedical.com'

export const revalidate = 3600

export async function GET() {
  const [products, factories, articles, certs] = await Promise.all([
    getGloveProducts(),
    getFactories(),
    getArticles(),
    getCertifications(),
  ])

  const lines: string[] = []
  lines.push('# BASIC Medical')
  lines.push('')
  lines.push(
    'BASIC Medical is a manufacturer of disposable medical and non-medical gloves with state-of-the-art facilities in Vietnam (Thanh Hoa Province) and Indonesia (North Sumatra). We supply healthcare providers, distributors, and OEM partners worldwide.'
  )
  lines.push('')
  lines.push('Contact: info@basicmedical.com')
  lines.push(`Website: ${BASE}`)
  lines.push('')
  lines.push('## Key pages')
  lines.push(`- ${BASE}/ — Homepage`)
  lines.push(`- ${BASE}/about — Company story, leadership, values, FAQ`)
  lines.push(`- ${BASE}/products/basic-glove — Full glove SKU catalog`)
  lines.push(`- ${BASE}/news — News and industry updates`)
  lines.push(`- ${BASE}/contact — Manufacturing locations and contact form`)
  lines.push('')
  lines.push('## Manufacturing footprint')
  for (const f of factories) {
    lines.push(
      `- ${f.name} (${f.country}${f.city ? ', ' + f.city : ''})${f.sizeM2 ? ` — ${f.sizeM2.toLocaleString()} m²` : ''}`
    )
  }
  lines.push('')
  lines.push('## Product catalog')
  for (const p of products) {
    lines.push(`### ${p.title}`)
    if (p.shortDescription) lines.push(p.shortDescription)
    if (p.keyFeatures.length > 0) lines.push(`Features: ${p.keyFeatures.join(', ')}`)
    if (p.certifications.length > 0)
      lines.push(`Certifications: ${p.certifications.map((c) => c.code).join(', ')}`)
    lines.push(`URL: ${BASE}/products/basic-glove`)
    lines.push('')
  }
  lines.push('## Quality standards')
  for (const c of certs) {
    lines.push(`- ${c.code}${c.name ? ' — ' + c.name : ''}`)
  }
  lines.push('')
  lines.push('## Recent articles')
  for (const a of articles) {
    lines.push(`- ${a.title} (${a.publishedAt.slice(0, 10)}) — ${BASE}/news/${a.slug}`)
    if (a.excerpt) lines.push(`  ${a.excerpt}`)
  }

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
