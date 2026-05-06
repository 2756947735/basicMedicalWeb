'use client'

import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { useTranslations } from 'next-intl'
import { track } from '@/lib/analytics/track'

type FormValues = {
  name: string
  company: string
  email: string
  country?: string
  product?: string
  phone: string
  requirements?: string
  // Honeypot — see render block below. Real users never see this field, so any
  // truthy value almost certainly means a bot auto-filled every <input>.
  website?: string
}

const PRODUCT_OPTIONS = [
  'Disposable Nitrile Exam Gloves',
  'SYNGUARD Ultra Nitrile Exam',
  'SYNGUARD Pro Nitrile Exam',
  'Biodegradable Nitrile',
  'Accelerator-Free Nitrile',
  'Sterile Nitrile Exam',
  'Non-medical Gloves',
  'OEM Services',
]

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const t = useTranslations('contact.form')
  const tCommon = useTranslations('common')
  // Label lets us distinguish submissions from the homepage vs /contact page
  // in GA/PostHog without code changes.
  const formLocation = compact ? 'homepage_cta' : 'contact_page'
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>()
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    // Honeypot trip: bot filled the hidden "website" field. Pretend success so
    // the bot doesn't probe for an alternate path, but never POST to HubSpot.
    if (data.website && data.website.trim() !== '') {
      track('contact_form_submit_blocked', {
        location: formLocation,
        reason: 'honeypot',
      })
      setStatus('success')
      reset()
      return
    }

    const portalId =
      process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || '242572787'
    const formId =
      process.env.NEXT_PUBLIC_HUBSPOT_CONTACT_FORM_ID ||
      '362ae80d-4806-4673-a299-1ff3b016cf99'

    // HubSpot Forms Submissions API v3 — universal endpoint, auto-routes by portal.
    const endpoint = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`

    const fields: Array<{ objectTypeId: string; name: string; value: string }> = [
      { objectTypeId: '0-1', name: 'firstname', value: data.name },
      { objectTypeId: '0-1', name: 'company', value: data.company },
      { objectTypeId: '0-1', name: 'email', value: data.email },
      // Form binds the phone field to hs_whatsapp_phone_number, not plain `phone`.
      { objectTypeId: '0-1', name: 'hs_whatsapp_phone_number', value: data.phone },
    ]
    if (data.country)
      fields.push({ objectTypeId: '0-1', name: 'country', value: data.country })
    if (data.product)
      fields.push({
        objectTypeId: '0-1',
        name: 'product_interest',
        value: data.product,
      })
    if (data.requirements)
      fields.push({
        objectTypeId: '0-1',
        name: 'message',
        value: data.requirements,
      })

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields,
          context: {
            pageUri:
              typeof window !== 'undefined' ? window.location.href : undefined,
            pageName:
              typeof document !== 'undefined' ? document.title : undefined,
          },
        }),
      })

      if (!res.ok) {
        const body = await res.text().catch(() => '')
        console.error('[contact form submit] HubSpot error', res.status, body)
        track('contact_form_submit_error', {
          location: formLocation,
          status: res.status,
        })
        setStatus('error')
        return
      }

      track('contact_form_submit', {
        location: formLocation,
        product: data.product || 'none',
        has_country: Boolean(data.country),
      })
      setStatus('success')
      reset()
    } catch (err) {
      console.error('[contact form submit] network error', err)
      track('contact_form_submit_error', {
        location: formLocation,
        status: 'network_error',
      })
      setStatus('error')
    }
  }

  const fieldCls =
    'w-full px-3 py-2.5 bg-gray-100 border border-transparent rounded focus:border-[color:var(--color-brand-primary)] focus:outline-none focus:bg-white text-sm'

  return (
    <form
      id="contactForm"
      onSubmit={handleSubmit(onSubmit)}
      className={`bg-white ${compact ? 'p-6 md:p-8 rounded-lg border border-gray-200' : 'p-8 md:p-10 shadow-[var(--shadow-card)] rounded-lg'}`}
      noValidate
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1.5">
            {t('name')}<span className="text-[color:var(--color-brand-primary)]">*</span>
          </label>
          <input {...register('name', { required: t('nameRequired') })} className={fieldCls} />
          {errors.name && (
            <p className="text-xs text-[color:var(--color-error)] mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1.5">
            {t('company')}<span className="text-[color:var(--color-brand-primary)]">*</span>
          </label>
          <input
            {...register('company', { required: t('companyRequired') })}
            className={fieldCls}
          />
          {errors.company && (
            <p className="text-xs text-[color:var(--color-error)] mt-1">{errors.company.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1.5">
            {t('email')}<span className="text-[color:var(--color-brand-primary)]">*</span>
          </label>
          <input
            type="email"
            {...register('email', {
              required: t('emailRequired'),
              pattern: { value: /^\S+@\S+\.\S+$/, message: t('emailInvalid') },
            })}
            className={fieldCls}
          />
          {errors.email && (
            <p className="text-xs text-[color:var(--color-error)] mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1.5">{t('country')}</label>
          <input {...register('country')} className={fieldCls} />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1.5">
            {t('product')}
          </label>
          <select {...register('product')} className={fieldCls}>
            <option value="">{t('selectProduct')}</option>
            {PRODUCT_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1.5">
            {t('phone')}<span className="text-[color:var(--color-brand-primary)]">*</span>
          </label>
          <input
            type="tel"
            placeholder="+852"
            {...register('phone', { required: t('phoneRequired') })}
            className={fieldCls}
          />
          {errors.phone && (
            <p className="text-xs text-[color:var(--color-error)] mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1.5">{t('requirements')}</label>
          <textarea rows={3} {...register('requirements')} className={fieldCls} />
        </div>

        {/* Honeypot — visually hidden + aria-hidden + tab-skipped + auto-fill
          * disabled. Real users will never reach or fill this; bots that
          * hose every <input> on a form will trip it and be silently dropped
          * in onSubmit above. Kept inside the form (not display:none) so
          * spam scripts that ignore display:none still see it. */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-10000px',
            top: 'auto',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
          }}
        >
          <label>
            Website (leave blank)
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('website')}
            />
          </label>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary-hover)] text-white px-6 py-2 text-sm font-medium disabled:opacity-60 transition-colors"
        >
          {isSubmitting ? tCommon('submitting') : tCommon('submit')}
        </button>
      </div>

      {status === 'success' && (
        <p className="mt-4 text-sm text-[color:var(--color-success)]">{t('success')}</p>
      )}
      {status === 'error' && (
        <p className="mt-4 text-sm text-[color:var(--color-error)]">{t('error')}</p>
      )}
    </form>
  )
}
