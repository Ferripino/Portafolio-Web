'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion ? false : { opacity: 0, y: 18 }

  return (
    <section
      id="inicio"
      className="grid-bg relative flex min-h-[42rem] items-center overflow-hidden px-5 pb-16 pt-28 sm:pb-20 lg:min-h-[46rem] lg:px-8"
    >
      <div className="page-shell relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-16">
        <div className="max-w-3xl">
          <motion.p
            initial={reveal}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan sm:text-sm"
          >
            <span className="size-2 rounded-full bg-cyan" aria-hidden="true" />
            Hola, soy Fabián Pelegrín
          </motion.p>
          <motion.h1
            initial={reveal}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="font-serif text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-foreground text-balance sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            Desarrollador <span className="gradient-text">Full Stack</span>
          </motion.h1>
          <motion.p
            initial={reveal}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.13 }}
            className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
          >
            Especializado en crear experiencias digitales impactantes y funcionales que conectan marcas con usuarios.
          </motion.p>
          <motion.div
            initial={reveal}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#proyectos" className="button-primary">
              Ver proyectos <FiArrowDownRight aria-hidden="true" />
            </a>
            <a href="#contacto" className="button-secondary">
              Contáctame <FiArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
          <motion.div
            initial={reveal}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.27 }}
            className="mt-12 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:mt-16"
          >
            <span className="h-px w-8 bg-cyan" aria-hidden="true" />
            Experiencias digitales · Desarrollo web
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mx-auto w-full max-w-[25rem] lg:max-w-[29rem]"
        >
          <div className="relative aspect-square rounded-full border border-cyan/25 p-2.5 sm:p-3">
            <div className="absolute inset-2.5 overflow-hidden rounded-full border border-foreground/10 bg-background sm:inset-3">
              <Image
                src="/images/hero-visual.png"
                alt="Ilustración tecnológica del portfolio original"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 38vw"
                className="object-cover object-[24%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-background/5 via-transparent to-background/45" aria-hidden="true" />
            </div>
            <span className="absolute right-[11%] top-[14%] size-2 rounded-full bg-cyan" aria-hidden="true" />
            <span className="absolute bottom-[17%] left-[4%] h-px w-8 bg-cyan/70" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
