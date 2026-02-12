export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Smoothly scroll to an element by id while accounting for sticky headers.
 * Falls back to instant scroll when the user prefers reduced motion.
 */
export function scrollToId(id: string, opts?: { offset?: number; updateHash?: boolean }) {
  if (typeof window === 'undefined') return
  const el = document.getElementById(id)
  if (!el) return

  const header = document.querySelector('header')
  const headerH = header ? (header as HTMLElement).getBoundingClientRect().height : 0
  const extra = opts?.offset ?? 12

  const top = el.getBoundingClientRect().top + window.scrollY - headerH - extra
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'
  window.scrollTo({ top: Math.max(0, top), behavior })

  if (opts?.updateHash) {
    // keep URL in sync without jumping
    try {
      history.pushState(null, '', `#${id}`)
    } catch {
      /* noop */
    }
  }
}
