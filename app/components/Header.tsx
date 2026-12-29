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

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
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
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="mobile-navigation-link group rounded-xl px-4 py-3 text-base font-medium text-slate-300 transition-colors hover:bg-white/[.04] hover:text-white md:rounded-lg md:px-3 md:py-2 md:text-sm"
            >
              <span>{label}</span>
              <FiArrowUpRight className="text-cyan opacity-0 transition-opacity group-hover:opacity-100 md:hidden" aria-hidden="true" />
            </a>
          ))}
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
  )
}
