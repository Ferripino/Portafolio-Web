import { SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, SiGit, SiGithub, SiPython, SiFastapi, SiSupabase } from 'react-icons/si'
import type { IconType } from 'react-icons'
import { SectionLabel } from './SectionLabel'

const skills: { name: string; Icon: IconType }[] = [
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'React', Icon: SiReact },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Tailwind CSS', Icon: SiTailwindcss },
  { name: 'Git', Icon: SiGit },
  { name: 'GitHub', Icon: SiGithub },
  { name: 'Python', Icon: SiPython },
  { name: 'FastAPI', Icon: SiFastapi },
  { name: 'Supabase', Icon: SiSupabase },
]

export function Skills() {
  return (
    <section id="habilidades" className="border-t border-white/10 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Habilidades</SectionLabel>
        <h2 className="mt-3 text-balance font-display text-3xl font-semibold text-white sm:text-4xl">Las tecnologías con las que trabajo</h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          {skills.map(({ name, Icon }) => (
            <li key={name} className="group flex min-h-[136px] flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-surface p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 sm:min-h-[176px] sm:gap-8 sm:p-6">
              <div className="flex items-start justify-between">
                <Icon className="text-3xl text-slate-100 transition-colors duration-300 group-hover:text-cyan sm:text-5xl" aria-hidden="true" />
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan/40 transition-colors duration-300 group-hover:bg-cyan" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold text-white sm:text-lg">{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
