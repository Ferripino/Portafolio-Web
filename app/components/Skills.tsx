import { SiGit, SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si'
import type { IconType } from 'react-icons'

const skills: { name: string; Icon: IconType }[] = [
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'React', Icon: SiReact },
  { name: 'Tailwind CSS', Icon: SiTailwindcss },
  { name: 'Git', Icon: SiGit },
]

export function Skills() {
  return (
    <section id="habilidades" className="section-rule px-5 py-20 sm:py-24 lg:px-8">
      <div className="page-shell">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-cyan sm:text-sm">
            Stack principal
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.045em] text-foreground text-balance sm:text-6xl">
            Herramientas para <span className="gradient-text">crear mejor.</span>
          </h2>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map(({ name, Icon }, index) => (
            <li
              key={name}
              className="glass neon-border animate-rise group flex min-h-36 flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-accent sm:min-h-40 sm:p-6"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <Icon
                aria-hidden="true"
                className="text-3xl text-cyan transition-transform duration-300 group-hover:scale-110 sm:text-4xl"
              />
              <span className="mt-8 text-sm font-medium text-foreground">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
