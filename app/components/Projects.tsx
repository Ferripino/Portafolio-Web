import Image from 'next/image'
import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '@/types'

function ProjectLink({ href, title }: { href: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver proyecto ${title} en una nueva pestaña`}
      className="button-secondary mt-auto self-start px-3.5 text-xs"
    >
      Ver proyecto <FiArrowUpRight aria-hidden="true" />
    </a>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="proyectos" className="section-rule px-5 py-20 sm:py-24 lg:px-8">
      <div className="page-shell">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan sm:text-sm">
            Proyectos seleccionados
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-[-0.045em] text-foreground text-balance sm:text-6xl">
            Mi portfolio <span className="text-cyan">en detalle.</span>
          </h2>
        </div>

        <div className="mt-9 grid items-stretch gap-4 sm:mt-11 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="glass group flex h-full flex-col overflow-hidden rounded-xl transition-colors duration-300 hover:border-cyan/35"
            >
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir ${project.title} en una nueva pestaña`}
                className="relative block aspect-[16/9] overflow-hidden bg-foreground/5"
              >
                <Image
                  src={project.image}
                  alt={`Captura de pantalla de ${project.title}`}
                  fill
                  priority={project.featured}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`${project.slug === 'leadgen' ? 'object-contain' : 'object-cover object-center'} transition-transform duration-500 group-hover:scale-[1.02]`}
                />
              </a>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
                {project.technologies.length > 0 && (
                  <p className="mt-4 border-t border-foreground/10 pt-3 text-xs leading-5 text-muted">
                    <span className="font-mono font-semibold text-cyan">Stack</span>
                    <span aria-hidden="true"> / </span>
                    {project.technologies.join(' · ')}
                  </p>
                )}
                <ProjectLink href={project.href} title={project.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
