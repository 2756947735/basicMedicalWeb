'use client'

import { useEffect, useState } from 'react'

/**
 * Slim 4px progress bar pinned to the top of the viewport that fills
 * as the user scrolls through the article. Brand-red on a transparent
 * track so it overlays the page chrome without a hard background.
 *
 * Mounted only on the article detail page (the layout's static
 * gradient header bar handles other pages). Uses requestAnimationFrame
 * to debounce the scroll handler — calling setState on every raw
 * scroll event jank-jacks the page on long articles.
 */
export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const compute = () => {
      const doc = document.documentElement
      const scrolled = window.scrollY
      // How much of the document is reachable above the bottom of the viewport.
      const total = Math.max(doc.scrollHeight - window.innerHeight, 1)
      setProgress(Math.min(1, Math.max(0, scrolled / total)))
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        compute()
        frame = 0
      })
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-1 z-[60] pointer-events-none"
    >
      <div
        className="h-full bg-[color:var(--color-brand-primary)] transition-[width] duration-100 ease-out"
        style={{ width: `${(progress * 100).toFixed(2)}%` }}
      />
    </div>
  )
}
