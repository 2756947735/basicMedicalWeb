import { notFound } from 'next/navigation'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HtmlLang from '@/components/layout/HtmlLang'
import LeadPopup from '@/components/lead/LeadPopup'
import { routing } from '@/lib/i18n/routing'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  // Enable static rendering for this locale segment.
  setRequestLocale(locale)

  return (
    <NextIntlClientProvider>
      <HtmlLang locale={locale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'BASIC Medical',
            url: 'https://www.basicmedical.com',
            description:
              'Leading manufacturer of high-quality medical products with state-of-the-art facilities in Vietnam and Indonesia.',
            sameAs: [
              'https://www.facebook.com/profile.php?id=61578953051620',
              'https://www.linkedin.com/company/basic-medical',
            ],
            contactPoint: [
              {
                '@type': 'ContactPoint',
                email: 'info@basicmedical.com',
                contactType: 'sales',
                areaServed: 'Worldwide',
                availableLanguage: ['English', 'Chinese'],
              },
            ],
          }),
        }}
      />

      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* Triggers itself on scroll/time, suppresses on /contact and once per
        * session. Only renders in production-style environments via the same
        * gate the layout uses for GA / PostHog. */}
      {(process.env.NODE_ENV === 'production' ||
        process.env.NEXT_PUBLIC_ENABLE_THIRD_PARTY_IN_DEV === 'true') && (
        <LeadPopup />
      )}
    </NextIntlClientProvider>
  )
}
