import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import SplitHeading from './SplitHeading'

export default async function StorySection() {
  const t = await getTranslations('about')
  return (
    <section id="ourStory" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SplitHeading first={t('ourStoryPrefix')} second={t('ourStory')} />
            <div className="space-y-5 text-gray-700 leading-relaxed">
              <p>{t('ourStoryBody1')}</p>
              <p>{t('ourStoryBody2')}</p>
              <p className="text-lg font-semibold text-black pt-4">{t('ourStoryQuote')}</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
            <Image
              src="/images/about/our-story.webp"
              alt="BASIC Medical story"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
