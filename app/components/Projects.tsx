'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '@/types'

function ProjectLink({ href, title }: { href?: string; title: string }) {
  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver demo de ${title} en una nueva pestaña`}
      className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-foreground/15 px-3.5 text-xs font-semibold text-foreground transition hover:border-cyan hover:text-cyan focus-visible:outline-offset-2"
    >
      Ver demo <FiArrowUpRight aria-hidden="true" />
    </a>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion ? false : { opacity: 0, y: 18 }

  return (
    <section id="proyectos" className="section-rule px-5 py-20 sm:py-24 lg:px-8">
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-cyan sm:text-sm">
              Proyectos seleccionados
            </p>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-[-0.045em] text-foreground text-balance sm:text-6xl">
              Trabajo que habla <span className="gradient-text">por sí solo.</span>
            </h2>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={reveal}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : (index % 3) * 0.07 }}
              className={`glass neon-border group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan/40 ${project.featured ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir la demo de ${project.title} en una nueva pestaña`}
                  className="relative block aspect-[16/9] overflow-hidden bg-foreground/5"
                >
                  <Image
                    src={project.image}
                    alt={`Captura de ${project.title}`}
                    fill
                    priority={project.featured}
                    loading={project.featured ? 'eager' : 'lazy'}
                    decoding="async"
                    sizes={project.featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'}
                    className="object-cover transition duration-700 group-hover:scale-[1.035]"
                  />
                </a>
              ) : (
                <div className="relative aspect-[16/9] overflow-hidden bg-foreground/5">
                  <Image
                    src={project.image}
                    alt={`Captura de ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.035]"
                  />
                </div>
              )}

              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-serif text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {project.title}
                  </h3>
                  <ProjectLink href={project.href} title={project.title} />
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
                {project.highlights.length > 0 && (
                  <ul className="mt-4 grid gap-2 text-sm leading-6 text-muted">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies.length > 0 && (
                  <p className="mt-5 border-t border-foreground/10 pt-4 text-xs leading-6 text-muted">
                    <span className="font-mono font-semibold text-cyan">Stack</span>
                    <span aria-hidden="true"> / </span>
                    {project.technologies.join(' · ')}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
