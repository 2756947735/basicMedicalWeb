// Convert Sanity Portable Text → our flat ArticleBlock[] used by ArticleBody.
// Groups consecutive bullet-list items into a single { type: 'ul', items: [...] }.

import type { ArticleBlock } from './types'

type PTBlock = {
  _type: string
  style?: string
  listItem?: string
  children?: Array<{ _type: string; text?: string }>
}

function blockText(b: PTBlock): string {
  return (b.children ?? [])
    .filter((c) => c._type === 'span')
    .map((c) => c.text ?? '')
    .join('')
}

export function convertPortableText(blocks: PTBlock[] | undefined | null): ArticleBlock[] {
  if (!blocks?.length) return []
  const out: ArticleBlock[] = []
  let pendingList: string[] | null = null

  const flushList = () => {
    if (pendingList && pendingList.length) {
      out.push({ type: 'ul', items: pendingList })
    }
    pendingList = null
  }

  for (const b of blocks) {
    if (b._type !== 'block') continue

    if (b.listItem === 'bullet') {
      pendingList ??= []
      pendingList.push(blockText(b))
      continue
    }

    flushList()
    const text = blockText(b)
    if (!text) continue

    if (b.style === 'h2') out.push({ type: 'h2', text })
    else if (b.style === 'h3') out.push({ type: 'h3', text })
    else out.push({ type: 'p', text })
  }
  flushList()
  return out
}
