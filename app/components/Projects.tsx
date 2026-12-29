import Image from 'next/image'
import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '@/types'
import { SectionLabel } from './SectionLabel'

function TechList({ technologies }: { technologies: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías utilizadas">
      {technologies.map((tech) => (
        <li key={tech} className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[11px] leading-4 text-slate-400">
          {tech}
        </li>
      ))}
    </ul>
  )
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-surface">
      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="relative aspect-[16/10] bg-surface lg:aspect-auto lg:min-h-[400px]">
          <Image
            src={project.image}
            alt={project.imageAlt ?? `Vista previa del proyecto ${project.title}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 660px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="font-mono text-xs text-cyan">Proyecto destacado</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">{project.title}</h3>
          <p className="mt-4 text-base leading-7 text-slate-400">{project.description}</p>
          <TechList technologies={project.technologies} />
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver proyecto ${project.title} (se abre en una pestaña nueva)`}
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-cyan/40 px-5 py-2.5 text-sm font-medium text-cyan transition-colors hover:border-cyan hover:bg-cyan hover:text-background"
            >
              Ver proyecto <FiArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition-colors hover:border-white/20">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <Image
          src={project.image}
          alt={project.imageAlt ?? `Vista previa del proyecto ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver proyecto ${project.title} (se abre en una pestaña nueva)`}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-cyan transition-colors hover:text-white"
            >
              Ver proyecto <FiArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </div>
        <p className="mt-2.5 text-sm leading-6 text-slate-400">{project.description}</p>
        <TechList technologies={project.technologies} />
      </div>
    </article>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  const featured = projects.find((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)

  return (
    <section id="proyectos" className="border-t border-white/10 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>Proyectos</SectionLabel>
            <h2 className="mt-3 text-balance font-display text-3xl font-semibold text-white sm:text-4xl">Lo que he construido</h2>
          </div>
          <p className="font-mono text-xs text-slate-400">{projects.length} proyectos</p>
        </div>
        {featured ? (
          <div className="mt-12">
            <FeaturedProject project={featured} />
          </div>
        ) : null}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
