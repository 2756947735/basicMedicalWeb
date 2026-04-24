'use client'

import { track } from '@/lib/analytics/track'

/**
 * Wraps a mailto: / tel: / external link with click tracking.
 * Use inside server components (which can't attach onClick) to still capture
 * when users take the "contact outside the form" escape hatches.
 */
export default function TrackedContactLink({
  href,
  channel,
  location,
  className,
  children,
  ...rest
}: {
  href: string
  channel: 'email' | 'phone' | 'whatsapp' | 'social'
  location: string
  className?: string
  children: React.ReactNode
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => track('contact_info_click', { channel, location, href })}
      {...rest}
    >
      {children}
    </a>
  )
}
