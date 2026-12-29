'use client'

import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contacto', href: '#contacto' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length === 0) return
        const current = visible.reduce((closest, entry) =>
          entry.intersectionRatio > closest.intersectionRatio ? entry : closest
        )
        setActive(`#${current.target.id}`)
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const handleBreakpoint = () => {
      if (desktop.matches) setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', handleBreakpoint)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleBreakpoint)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 cursor-default bg-background/70 backdrop-blur-[2px] transition-opacity duration-200 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.08] bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8 sm:py-4">
          <a
            href="#inicio"
            className="font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-cyan"
            onClick={() => setOpen(false)}
            aria-label="Fabián Pelegrín, inicio"
          >
            <span className="text-cyan">F</span>P<span className="text-cyan">.</span>
          </a>
          <nav
            id="primary-navigation"
            className={`mobile-navigation ${open ? 'mobile-navigation-open' : ''}`}
            aria-label="Navegación principal"
          >
            {links.map(({ label, href }) => {
              const isActive = active === href
              return (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`mobile-navigation-link group rounded-xl px-4 py-3 text-base font-medium transition-colors md:rounded-lg md:px-3 md:py-2 md:text-sm ${
                    isActive
                      ? 'bg-cyan/[.08] text-white md:bg-transparent md:text-cyan'
                      : 'text-slate-300 hover:bg-white/[.04] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full bg-cyan transition-opacity md:hidden ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                    {label}
                  </span>
                  <FiArrowUpRight
                    className={`text-cyan transition-opacity md:hidden ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              )
            })}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mobile-navigation-cta inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-white md:hidden"
            >
              Hablemos <FiArrowUpRight aria-hidden="true" />
            </a>
          </nav>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[.03] text-slate-200 transition-colors hover:border-cyan/30 hover:text-cyan md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-controls="primary-navigation"
            aria-expanded={open}
          >
            {open ? <FiX size={20} aria-hidden="true" /> : <FiMenu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>
    </>
  )
}
