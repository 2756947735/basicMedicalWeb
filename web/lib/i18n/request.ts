import { getRequestConfig } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from './routing'
import enMessages from '../../messages/en.json'
import zhMessages from '../../messages/zh.json'
import viMessages from '../../messages/vi.json'

// Static import map avoids dynamic require() which Vercel Edge runtime rejects.
const MESSAGES = {
  en: enMessages,
  zh: zhMessages,
  vi: viMessages,
} as const

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale

  return {
    locale,
    messages: MESSAGES[locale],
  }
})
