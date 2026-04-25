import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import PageHeader from '@/components/about/PageHeader'
import { buildAlternates } from '@/lib/seo/alternates'
import type { Locale } from '@/lib/i18n/routing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return {
    title: 'Privacy Policy',
    description: 'BASIC Medical privacy policy and data handling practices.',
    alternates: buildAlternates(locale as Locale, '/privacy'),
  }
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const tFooter = await getTranslations('footer')
  return (
    <>
      <PageHeader
        title={tFooter('privacy')}
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: tFooter('privacy') }]}
      />
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 prose prose-lg text-gray-700">
          <p>
            BASIC Medical respects your privacy. This page outlines what data we collect when you
            visit basicmedical.com, how we use it, and your rights regarding that data.
          </p>

          <h2>Information We Collect</h2>
          <p>
            When you submit a contact form, we collect your name, email, company, phone number, and
            the message content. When you browse the site, we collect anonymous usage analytics via
            Google Tag Manager.
          </p>

          <h2>How We Use Information</h2>
          <ul>
            <li>To respond to your inquiry or quote request</li>
            <li>To send relevant product information when you request it</li>
            <li>To improve our website and product offerings</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2>Data Sharing</h2>
          <p>
            We do not sell or rent personal information. We share data with our regional sales teams
            (Vietnam, Indonesia, Singapore, USA) to fulfill your inquiry, and with service providers
            (HubSpot, Google Analytics) under data processing agreements.
          </p>

          <h2>Cookies</h2>
          <p>
            This site uses cookies for analytics and form functionality. You can disable cookies
            through your browser settings without losing access to most site content.
          </p>

          <h2>Your Rights</h2>
          <p>
            You may request access, correction, or deletion of your personal data by emailing{' '}
            <a href="mailto:info@basicmedical.com">info@basicmedical.com</a>.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy-related questions, please contact{' '}
            <a href="mailto:info@basicmedical.com">info@basicmedical.com</a>.
          </p>

          <p className="text-sm text-gray-500 mt-12">Last updated: 2026-04-17</p>
        </div>
      </section>
    </>
  )
}
