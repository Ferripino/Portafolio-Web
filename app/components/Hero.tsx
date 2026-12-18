'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion ? false : { opacity: 0, y: 24 }

  return (
    <section id="inicio" className="relative isolate overflow-hidden pb-20 pt-24 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-36">
      <div className="grid-surface pointer-events-none absolute inset-x-0 top-0 -z-10 h-[90%]" aria-hidden="true" />
      <div className="page-shell grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
        <div>
          <motion.p initial={reveal} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent shadow-accent" aria-hidden="true" />
            Fabián Pelegrín <span className="text-muted/80">/</span> Desarrollador Full Stack
          </motion.p>
          <motion.h1 initial={reveal} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }} className="max-w-5xl font-serif text-[clamp(3rem,8vw,7.6rem)] font-medium leading-[.99] tracking-[-.055em] text-foreground text-balance">
            Diseño y desarrollo <span className="text-gradient">experiencias web</span> que avanzan ideas.
          </motion.h1>
          <motion.div initial={reveal} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }} className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Construyo productos digitales, sitios y herramientas SaaS combinando desarrollo frontend, diseño de producto e inteligencia artificial.
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="#proyectos" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-background transition duration-300 hover:-translate-y-1 hover:shadow-accent">
                Ver proyectos <FiArrowDown aria-hidden="true" />
              </a>
              <a href="#contacto" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/15 px-5 text-sm font-medium text-foreground transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:text-accent">
                Contacto <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
        <motion.aside initial={reveal} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }} className="hidden border-l border-foreground/10 pl-6 pb-1 lg:block" aria-label="Áreas de trabajo">
          <p className="eyebrow mb-5">Lo que hago</p>
          <ul className="space-y-4 text-sm text-muted">
            <li>Desarrollo web</li>
            <li>Productos SaaS</li>
            <li>Experiencias con IA</li>
          </ul>
        </motion.aside>
      </div>
    </section>
  )
}
