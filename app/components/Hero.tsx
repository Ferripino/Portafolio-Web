'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion ? false : { opacity: 0, y: 22 }

  return (
    <section
      id="inicio"
      className="grid-bg relative flex min-h-[42rem] items-center overflow-hidden px-5 pb-16 pt-32 sm:pb-20 lg:min-h-[46rem] lg:px-8"
    >
      <div className="page-shell relative z-10">
        <motion.p
          initial={reveal}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-5 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-cyan sm:text-sm"
        >
          <span className="h-2 w-2 rounded-full bg-cyan shadow-accent" aria-hidden="true" />
          Hola, soy Fabián Pelegrín
        </motion.p>
        <motion.h1
          initial={reveal}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="max-w-5xl font-serif text-5xl font-bold leading-[1.04] tracking-[-0.055em] text-foreground text-balance sm:text-7xl lg:text-8xl"
        >
          Construyo productos <span className="gradient-text">digitales</span> con intención.
        </motion.h1>
        <motion.div
          initial={reveal}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-7 flex items-center gap-3 font-mono text-sm text-muted"
        >
          <span className="h-px w-8 bg-cyan" aria-hidden="true" />
          Desarrollador Full Stack / Next.js
        </motion.div>
        <motion.div
          initial={reveal}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-7 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Creo interfaces rápidas, accesibles y memorables combinando ingeniería frontend, diseño de producto e inteligencia artificial.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="#proyectos"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cyan px-6 text-sm font-semibold text-background transition duration-300 hover:-translate-y-1 hover:bg-foreground"
            >
              Ver proyectos <FiArrowDownRight aria-hidden="true" />
            </a>
            <a
              href="#contacto"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/20 px-6 text-sm font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-cyan hover:text-cyan"
            >
              Hablemos <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </motion.div>
        <motion.ul
          initial={reveal}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-14 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted/80 sm:mt-20"
          aria-label="Áreas de trabajo"
        >
          <li>Frontend</li>
          <li>Producto digital</li>
          <li>IA aplicada</li>
        </motion.ul>
      </div>
    </section>
  )
}
