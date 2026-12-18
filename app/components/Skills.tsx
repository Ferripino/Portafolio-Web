import { SiNextdotjs, SiTypescript, SiReact, SiTailwindcss, SiGit, SiGithub } from 'react-icons/si'
import type { IconType } from 'react-icons'

const skills: { name: string; Icon: IconType }[] = [
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'React', Icon: SiReact },
  { name: 'Tailwind CSS', Icon: SiTailwindcss },
  { name: 'Git', Icon: SiGit },
  { name: 'GitHub', Icon: SiGithub },
]

export function Skills() {
  return (
    <section id="habilidades" className="section-rule py-20 sm:py-28">
      <div className="page-shell">
        <div className="max-w-2xl">
          <p className="eyebrow">Tecnologías</p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-[-.04em] text-foreground text-balance sm:text-6xl">Herramientas que uso <span className="text-gradient">para construir.</span></h2>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map(({ name, Icon }, index) => (
            <li key={name} className="animate-enter card-surface group flex min-h-36 flex-col justify-between rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-accent sm:min-h-40 sm:p-5" style={{ animationDelay: `${index * 70}ms` }}>
              <Icon aria-hidden="true" className="text-3xl text-accent transition-transform duration-300 group-hover:scale-110 sm:text-4xl" />
              <span className="mt-8 text-sm font-medium text-foreground">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
