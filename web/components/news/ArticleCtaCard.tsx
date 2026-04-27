import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'

const HEADLINE: Record<string, string> = {
  en: 'Contact us now or complete our inquiry form today.',
  zh: '现在联系我们,或填写询价表单。',
  vi: 'Liên hệ với chúng tôi ngay hoặc điền vào biểu mẫu hỏi giá ngay hôm nay.',
}

const SUBTEXT: Record<string, string> = {
  en: 'Our sales team replies within 24 hours with pricing, MOQ, and lead-time details.',
  zh: '销售团队 24 小时内回复价格、起订量与交期。',
  vi: 'Đội ngũ bán hàng phản hồi trong 24 giờ với giá, MOQ và thời gian giao hàng.',
}

/**
 * Sticky lead-magnet card on article pages. Server component because
 * it pulls translated CTA copy from next-intl. Renders inside the
 * sticky right-rail wrapper in the article page layout.
 */
export default async function ArticleCtaCard({
  locale,
}: {
  locale: string
}) {
  const tCommon = await getTranslations('common')

  return (
    <div className="bg-gradient-to-br from-[color:var(--color-brand-primary)] to-[#8b0014] text-white rounded-lg p-6 shadow-lg">
      <h3 className="text-base font-bold leading-snug mb-3">
        {HEADLINE[locale] ?? HEADLINE.en}
      </h3>
      <p className="text-sm text-white/85 leading-relaxed mb-5">
        {SUBTEXT[locale] ?? SUBTEXT.en}
      </p>
      <Link
        href="/contact"
        className="block w-full text-center px-4 py-2.5 rounded-md bg-white text-[color:var(--color-brand-primary)] hover:bg-gray-100 text-sm font-semibold transition-colors"
      >
        {tCommon('getInTouch')}
      </Link>
    </div>
  )
}
