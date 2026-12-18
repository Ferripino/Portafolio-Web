'use client'

import { useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contacto', href: '#contacto' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur-xl">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-background">
        Saltar al contenido
      </a>
      <div className="page-shell relative flex min-h-[4.5rem] items-center justify-between gap-6">
        <a href="#inicio" className="group flex min-w-0 items-center gap-3" aria-label="Fabián Pelegrín, inicio">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-accent/40 bg-accent/10 font-serif text-sm font-semibold text-accent transition group-hover:bg-accent group-hover:text-background">FP</span>
          <span className="flex flex-col leading-tight">
            <span className="font-semibold tracking-tight text-foreground">Fabián Pelegrín</span>
            <span className="mt-1 text-[.68rem] text-muted">Desarrollador Full Stack</span>
          </span>
        </a>

        <nav id="primary-navigation" aria-label="Navegación principal" className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-foreground/10 bg-background px-4 py-4 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-foreground/5 hover:text-foreground md:px-0 md:py-2 md:hover:bg-transparent">
              {item.label}
            </a>
          ))}
          <a href="https://wa.me/+5356253084" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)} className="ml-0 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-background transition hover:-translate-y-0.5 hover:shadow-accent md:ml-1">
            Hablemos <FiArrowUpRight aria-hidden="true" />
          </a>
        </nav>

        <button type="button" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-foreground/10 text-foreground transition hover:border-accent/50 hover:text-accent md:hidden" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <FiX size={19} aria-hidden="true" /> : <FiMenu size={19} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
