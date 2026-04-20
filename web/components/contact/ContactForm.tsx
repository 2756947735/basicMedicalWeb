'use client'

import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { useTranslations } from 'next-intl'

type FormValues = {
  name: string
  company: string
  email: string
  country?: string
  product?: string
  phone: string
  requirements?: string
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
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>()
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    // TODO: wire to HubSpot Forms API (portal 242572787) once form ID is available.
    await new Promise((r) => setTimeout(r, 600))
    console.log('[contact form submit]', data)
    setStatus('success')
    reset()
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
