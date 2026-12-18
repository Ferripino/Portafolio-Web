'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '@/types'

function ProjectLink({ href, title }: { href?: string; title: string }) {
  if (!href) return null

  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`Abrir el proyecto ${title} en una nueva pestaña`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm font-medium text-foreground transition hover:border-accent/60 hover:bg-accent/10 hover:text-accent">
      Ver proyecto <FiArrowUpRight aria-hidden="true" />
    </a>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  const reduceMotion = useReducedMotion()
  const featuredProject = projects.find((project) => project.featured)
  const additionalProjects = projects.filter((project) => !project.featured)
  const reveal = reduceMotion ? false : { opacity: 0, y: 22 }

  return (
    <section id="proyectos" className="section-rule py-20 sm:py-28">
      <div className="page-shell">
        <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Proyectos seleccionados</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl font-medium tracking-[-.04em] text-foreground text-balance sm:text-6xl">Ideas convertidas en <span className="text-gradient">productos reales.</span></h2>
          </div>
        </div>

        {featuredProject ? (
          <motion.article initial={reveal} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65 }} className="card-surface accent-glow grid overflow-hidden rounded-3xl lg:grid-cols-[1.12fr_.88fr]">
            <a href={featuredProject.href ?? '#contacto'} target={featuredProject.href ? '_blank' : undefined} rel={featuredProject.href ? 'noreferrer' : undefined} tabIndex={featuredProject.href ? undefined : -1} aria-label={featuredProject.href ? `Abrir ${featuredProject.title}` : undefined} className="group relative block aspect-[1.3/1] overflow-hidden bg-panel focus-visible:z-10 lg:aspect-auto lg:min-h-[25rem]">
              <Image src={featuredProject.image} alt={`Captura de la página pública de ${featuredProject.title}`} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.025]" />
            </a>
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
              <h3 className="mt-5 font-serif text-4xl font-medium tracking-[-.04em] text-foreground sm:text-5xl">{featuredProject.title}</h3>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">{featuredProject.description}</p>
              {featuredProject.highlights.length > 0 && <ul className="mt-5 grid gap-3 text-sm leading-6 text-muted">
                {featuredProject.highlights.map((highlight) => <li key={highlight} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{highlight}</li>)}
              </ul>}
              {featuredProject.technologies.length > 0 && <p className="mt-6 border-t border-foreground/10 pt-4 text-xs leading-6 text-muted"><span className="font-mono text-accent">Stack principal</span><br />{featuredProject.technologies.join(' · ')}</p>}
              <div className="mt-8"><ProjectLink href={featuredProject.href} title={featuredProject.title} /></div>
            </div>
          </motion.article>
        ) : null}

        {additionalProjects.length > 0 && (
          <div className="mt-6 grid items-start gap-5 sm:grid-cols-2">
            {additionalProjects.map((project, index) => (
              <motion.article key={project.slug} initial={reveal} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.07 }} className="group card-surface overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-accent/40">
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Abrir ${project.title} en una nueva pestaña`} className="relative block aspect-[16/10] overflow-hidden bg-panel">
                    <Image src={project.image} alt={`Captura de ${project.title}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 38vw" className="object-cover transition duration-700 group-hover:scale-[1.035]" />
                  </a>
                ) : (
                  <div className="relative aspect-[16/10] overflow-hidden bg-panel">
                    <Image src={project.image} alt={`Captura de ${project.title}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 38vw" className="object-cover transition duration-700 group-hover:scale-[1.035]" />
                  </div>
                )}
                <div className="flex flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">{project.title}</h3>
                    <ProjectLink href={project.href} title={project.title} />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
                  {project.technologies.length > 0 && <ul aria-label={`Tecnologías de ${project.title}`} className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-xs text-foreground/75">
                    {project.technologies.map((technology) => <li key={technology} className="border-b border-foreground/15 pb-1">{technology}</li>)}
                  </ul>}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
