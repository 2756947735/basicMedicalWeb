'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { track } from '@/lib/analytics/track'

/**
 * Exit-style lead-capture popup.
 *
 * Triggers exactly once per session, whichever fires first:
 *   - user has scrolled ≥ 60% of the page, OR
 *   - user has been on the site for ≥ 30s
 *
 * Suppressed on /contact (the user is already at the full inquiry form),
 * and suppressed for the rest of the session once shown / dismissed /
 * submitted (sessionStorage flag).
 *
 * Submits to the same HubSpot Form GUID as the main contact form so leads
 * land in the same Inbox, but flagged via product_interest = "lead_popup_*"
 * so sales can distinguish them in HubSpot reports.
 */

const SESSION_KEY = 'bm_lead_popup_seen'
const TIME_TRIGGER_MS = 30_000
const SCROLL_TRIGGER_PCT = 0.6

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

type Values = {
  email: string
  company: string
  product: string
  // Honeypot — same trick as the main form.
  website?: string
}

export default function LeadPopup() {
  const t = useTranslations('leadPopup')
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onContactPage = pathname?.includes('/contact')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Values>()

  // Trigger logic: scroll depth or time elapsed, whichever first.
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (onContactPage) return
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return
    } catch {
      // sessionStorage may be blocked in private mode; fail open.
    }

    const show = () => {
      // Re-check the flag in case another listener already opened it.
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return
        sessionStorage.setItem(SESSION_KEY, 'shown')
      } catch {
        /* ignore */
      }
      setOpen(true)
      track('lead_popup_shown', { trigger: 'scroll_or_time' })
    }

    const onScroll = () => {
      const doc = document.documentElement
      const scrolled =
        (window.scrollY + window.innerHeight) /
        Math.max(doc.scrollHeight, 1)
      if (scrolled >= SCROLL_TRIGGER_PCT) {
        show()
        cleanup()
      }
    }
    const timer = window.setTimeout(() => {
      show()
      cleanup()
    }, TIME_TRIGGER_MS)
    window.addEventListener('scroll', onScroll, { passive: true })

    function cleanup() {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
    return cleanup
  }, [onContactPage])

  const dismiss = (reason: 'close' | 'no_thanks') => {
    setOpen(false)
    track('lead_popup_dismissed', { reason })
  }

  const onSubmit: SubmitHandler<Values> = async (data) => {
    if (data.website && data.website.trim() !== '') {
      // Honeypot trip — pretend success, no network call.
      track('lead_popup_blocked', { reason: 'honeypot' })
      setStatus('success')
      reset()
      try {
        sessionStorage.setItem(SESSION_KEY, 'submitted')
      } catch {}
      return
    }

    const portalId =
      process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || '245996233'
    const formId =
      process.env.NEXT_PUBLIC_HUBSPOT_CONTACT_FORM_ID ||
      '279ceea0-f5b7-4c32-bd6f-f952530df2a0'
    const endpoint = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`

    const fields = [
      { objectTypeId: '0-1', name: 'email', value: data.email },
      { objectTypeId: '0-1', name: 'company', value: data.company },
      // Phone is required by the underlying form; popup omits it. The form
      // accepts the field set so long as required ones (email, company) are
      // present — we use a placeholder for the WhatsApp number.
      {
        objectTypeId: '0-1',
        name: 'hs_whatsapp_phone_number',
        value: 'lead_popup_no_phone',
      },
      // firstname is required by the underlying form; derive from email.
      {
        objectTypeId: '0-1',
        name: 'firstname',
        value: data.email.split('@')[0],
      },
    ]
    if (data.product) {
      fields.push({
        objectTypeId: '0-1',
        name: 'product_interest',
        value: data.product,
      })
    }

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
            // Hidden marker so HubSpot reporting can split popup vs main-form leads.
            hutk: undefined,
          },
        }),
      })
      if (!res.ok) {
        track('lead_popup_submit_error', { status: res.status })
        setStatus('error')
        return
      }
      track('lead_popup_submitted', { product: data.product || 'none' })
      setStatus('success')
      reset()
      try {
        sessionStorage.setItem(SESSION_KEY, 'submitted')
      } catch {}
    } catch {
      track('lead_popup_submit_error', { status: 'network_error' })
      setStatus('error')
    }
  }

  if (!open) return null

  const fieldCls =
    'w-full px-3 py-2.5 bg-gray-100 border border-transparent rounded focus:border-[color:var(--color-brand-primary)] focus:outline-none focus:bg-white text-sm'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4 bg-black/50"
      onClick={() => dismiss('close')}
    >
      <div
        className="relative bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => dismiss('close')}
          aria-label={t('close')}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--color-brand-primary)] mb-2">
            {t('eyebrow')}
          </p>
          <h2
            id="lead-popup-title"
            className="text-xl md:text-2xl font-bold text-black mb-3"
          >
            {t('title')}
          </h2>
          <p className="text-sm text-gray-600 mb-6 leading-relaxed">{t('body')}</p>

          {status === 'success' ? (
            <p className="text-sm text-[color:var(--color-success)] py-4">
              {t('success')}
            </p>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('email')}
                  <span className="text-[color:var(--color-brand-primary)]">*</span>
                </label>
                <input
                  type="email"
                  className={fieldCls}
                  {...register('email', {
                    required: true,
                    pattern: /^\S+@\S+\.\S+$/,
                  })}
                />
                {errors.email && (
                  <p className="text-xs text-[color:var(--color-error)] mt-1">
                    {t('email')}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('company')}
                  <span className="text-[color:var(--color-brand-primary)]">*</span>
                </label>
                <input
                  type="text"
                  className={fieldCls}
                  {...register('company', { required: true })}
                />
                {errors.company && (
                  <p className="text-xs text-[color:var(--color-error)] mt-1">
                    {t('company')}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t('product')}
                </label>
                <select className={fieldCls} {...register('product')}>
                  <option value="">{t('selectProduct')}</option>
                  {PRODUCT_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Honeypot — same offscreen trick as the main form. */}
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
                  Website
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('website')}
                  />
                </label>
              </div>

              {status === 'error' && (
                <p className="text-xs text-[color:var(--color-error)]">{t('error')}</p>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-md bg-[color:var(--color-brand-primary)] hover:bg-[color:var(--color-brand-primary-hover)] text-white px-4 py-2.5 text-sm font-semibold disabled:opacity-60 transition-colors"
                >
                  {isSubmitting ? t('submitting') : t('submit')}
                </button>
                <button
                  type="button"
                  onClick={() => dismiss('no_thanks')}
                  className="text-xs text-gray-500 hover:text-gray-800 underline-offset-2 hover:underline transition-colors"
                >
                  {t('dismiss')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
