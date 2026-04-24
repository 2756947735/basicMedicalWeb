import { getTranslations } from 'next-intl/server'
import ContactForm from '@/components/contact/ContactForm'

export default async function ContactCTASection() {
  const t = await getTranslations('home.contactCta')
  return (
    <section id="sendMessage" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-black mb-4">
            {t('title')}
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <div
            className="relative min-h-[480px] rounded-lg overflow-hidden bg-cover bg-center"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(230,0,18,0.05), rgba(59,130,246,0.08)), url(/images/contact/support.webp), linear-gradient(135deg, #fdf2f2, #eff6ff)',
            }}
            role="img"
            aria-label="BASIC Medical support team"
          />
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-center text-black mb-8">
              {t('formTitle')}
            </h3>
            <ContactForm compact />
          </div>
        </div>
      </div>
    </section>
  )
}
