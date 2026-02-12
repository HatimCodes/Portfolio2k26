import { useEffect, useRef } from 'react'

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).dataset.visible = 'true'
            obs.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12 },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return ref
}
