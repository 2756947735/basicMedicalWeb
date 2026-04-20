import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

// Drop-in replacements for Next.js navigation that are locale-aware.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing)
