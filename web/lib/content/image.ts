import type { ImageRef } from './types'

// Unified image src resolver. Current: returns local path (hardcoded under /public).
// Future (Sanity): returns urlFor(sanityImageRef).width(w).url()
export function imgSrc(ref: ImageRef | undefined, fallback = '/images/placeholder.svg'): string {
  return ref?.src ?? fallback
}

export function imgAlt(ref: ImageRef | undefined, fallback = ''): string {
  return ref?.alt ?? fallback
}
