'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    element.classList.add('reveal-observe')
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.classList.add('reveal-visible')
      observer.disconnect()
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref}>{children}</div>
}
