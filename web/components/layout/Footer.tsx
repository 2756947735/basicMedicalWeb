import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import TrackedContactLink from '@/components/analytics/TrackedContactLink'

const ENTITIES = [
  { region: 'SINGAPORE', name: 'BASIC INVESTMENT PET LTD' },
  { region: 'AMERICAN', name: 'BASIC MEDICAL TECHONOLOGY' },
  { region: 'VIETNAM', name: 'BASIC INTERNATIONAL VIETNAM CO.,LTD' },
  { region: 'INDONESIA', name: 'PT BASIC INTERNATIONAL SUMATERA' },
]

function MapPinIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0 text-gray-400 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

export default async function Footer() {
  const t = await getTranslations('footer')
  const tCommon = await getTranslations('common')

  const FOOTER_COLS = [
    {
      title: t('col.basic'),
      items: [
        { href: '/#introduction', label: t('link.introduction') },
        { href: '/#Products', label: t('link.productsServices') },
        { href: '/news', label: t('link.news') },
      ],
    },
    {
      title: t('col.about'),
      items: [
        { href: '/about#ourStory', label: t('link.ourStory') },
        { href: '/about#ourValues', label: t('link.ourValues') },
        { href: '/about#faq', label: t('link.faq') },
      ],
    },
    {
      title: t('col.products'),
      items: [
        { href: '/products/basic-glove', label: t('link.basicGlove') },
        { href: '/products/basic-glove#oemServices', label: t('link.oemServices') },
      ],
    },
    {
      title: t('col.contact'),
      items: [
        { href: '/contact#Location', label: t('link.location') },
        { href: '/contact#sendMessage', label: t('link.contactUs') },
      ],
    },
  ]

  return (
    <footer className="bg-[color:var(--color-footer)] text-gray-300 mt-0">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/images/logo/logo.webp" alt="BASIC Medical" width={32} height={32} />
              <span className="text-lg font-bold text-white">BASIC Medical</span>
            </div>
            <div className="flex items-start gap-2 text-sm mb-4">
              <MailIcon />
              <TrackedContactLink
                href="mailto:info@basicmedical.com"
                channel="email"
                location="footer"
                className="hover:text-white"
              >
                info@basicmedical.com
              </TrackedContactLink>
            </div>
            <ul className="space-y-3 text-xs text-gray-400 mb-6">
              {ENTITIES.map((e) => (
                <li key={e.region} className="flex items-start gap-2">
                  <MapPinIcon />
                  <span>
                    {e.region} - {e.name}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400">{tCommon('followUs')}</span>
              <TrackedContactLink
                href="https://www.facebook.com/profile.php?id=61578953051620"
                channel="social"
                location="footer_facebook"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Image src="/images/facebook.png" alt="Facebook" width={14} height={14} />
              </TrackedContactLink>
              <TrackedContactLink
                href="https://www.linkedin.com/company/basic-medical"
                channel="social"
                location="footer_linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Image src="/images/linkedin.png" alt="LinkedIn" width={14} height={14} />
              </TrackedContactLink>
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-base font-bold text-white mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">{t('rights')}</p>
          <div className="flex gap-6 text-xs text-gray-400">
            <Link href="/privacy" className="hover:text-white">
              {t('privacy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
