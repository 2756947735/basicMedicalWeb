import type { ArticleBlock } from '@/lib/content/types'

/**
 * Stable URL slug for an article heading. Used both as the rendered
 * <h2 id="..."> and as the TOC link target. Must be deterministic
 * across server and client renders so anchor links don't break.
 *
 * Strategy: lowercase, ASCII-fold, collapse spaces to dashes, strip
 * all other chars. Falls back to "section-N" when the heading text
 * has no ASCII characters (e.g. a Chinese-only heading).
 */
export function headingSlug(text: string, fallbackIndex: number): string {
  const ascii = text
    .toLowerCase()
    .replace(/[\u2018\u2019\u201C\u201D]/g, '') // smart quotes
    .replace(/&[a-z]+;/g, '') // html entities
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return ascii || `section-${fallbackIndex}`
}

export type TocItem = {
  id: string
  text: string
  level: 2 | 3
}

/**
 * Extract a flat table of contents from an article body.
 * Includes h2 + h3; nesting is handled at render time.
 */
export function extractToc(blocks: ArticleBlock[]): TocItem[] {
  return blocks
    .map((b, i) => {
      if (b.type === 'h2' || b.type === 'h3') {
        return {
          id: headingSlug(b.text, i),
          text: b.text,
          level: b.type === 'h2' ? (2 as const) : (3 as const),
        }
      }
      return null
    })
    .filter((x): x is TocItem => x !== null)
}
