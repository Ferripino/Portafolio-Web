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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/85 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-cyan focus:px-4 focus:py-2 focus:text-background"
      >
        Saltar al contenido
      </a>
      <div className="page-shell relative flex min-h-[4.75rem] items-center justify-between gap-5">
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Fabián Pelegrín, inicio"
        >
          <span className="font-serif text-xl font-bold tracking-tight text-foreground">
            <span className="text-cyan">F</span>P<span className="text-cyan">.</span>
          </span>
          <span className="hidden h-7 border-l border-foreground/15 sm:block" aria-hidden="true" />
          <span className="hidden text-xs font-medium text-muted sm:block">Desarrollador Full Stack</span>
        </a>

        <nav
          id="primary-navigation"
          aria-label="Navegación principal"
          className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-foreground/10 bg-background/95 p-4 shadow-lg shadow-background/30 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-foreground/5 hover:text-cyan md:px-2"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://wa.me/+5356253084"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-cyan px-5 text-sm font-semibold text-background transition duration-300 hover:-translate-y-0.5 hover:bg-foreground md:ml-1 md:mt-0"
          >
            Hablemos <FiArrowUpRight aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-foreground/15 text-foreground transition hover:border-cyan/60 hover:text-cyan md:hidden"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX size={20} aria-hidden="true" /> : <FiMenu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
