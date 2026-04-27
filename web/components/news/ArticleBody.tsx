import type { ArticleBlock } from '@/lib/content/types'
import { headingSlug } from '@/lib/news/article-utils'

export default function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="prose prose-lg max-w-none text-gray-800">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2
                key={i}
                id={headingSlug(block.text, i)}
                className="mt-10 mb-4 text-2xl md:text-3xl font-bold text-black scroll-mt-24"
              >
                {block.text}
              </h2>
            )
          case 'h3':
            return (
              <h3
                key={i}
                id={headingSlug(block.text, i)}
                className="mt-8 mb-3 text-xl md:text-2xl font-bold text-black scroll-mt-24"
              >
                {block.text}
              </h3>
            )
          case 'ul':
            return (
              <ul key={i} className="my-5 space-y-2 list-disc list-inside text-gray-700">
                {block.items.map((it, j) => (
                  <li key={j} className="leading-relaxed">
                    {it}
                  </li>
                ))}
              </ul>
            )
          case 'p':
          default:
            return (
              <p key={i} className="my-4 leading-relaxed text-gray-700">
                {block.text}
              </p>
            )
        }
      })}
    </div>
  )
}
