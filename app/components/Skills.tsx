import { SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, SiGit, SiGithub, SiPython, SiFastapi, SiSupabase } from 'react-icons/si'
import type { IconType } from 'react-icons'
import { SectionLabel } from './SectionLabel'

const skills: { name: string; Icon: IconType; color: string }[] = [
  { name: 'Next.js', Icon: SiNextdotjs, color: '#f8fafc' },
  { name: 'React', Icon: SiReact, color: '#61dafb' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#5b9bd5' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38bdf8' },
  { name: 'Git', Icon: SiGit, color: '#f05032' },
  { name: 'GitHub', Icon: SiGithub, color: '#e6edf3' },
  { name: 'Python', Icon: SiPython, color: '#4b8bbe' },
  { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
  { name: 'Supabase', Icon: SiSupabase, color: '#3ecf8e' },
]

export function Skills() {
  return (
    <section id="habilidades" className="border-t border-white/10 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Habilidades</SectionLabel>
        <h2 className="mt-3 text-balance font-display text-3xl font-semibold text-white sm:text-4xl">Las tecnologías con las que trabajo</h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          {skills.map(({ name, Icon, color }) => (
            <li key={name} className="group flex min-h-[136px] flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-surface p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 sm:min-h-[176px] sm:gap-8 sm:p-6">
              <div className="flex items-start justify-between">
                <Icon className="text-3xl transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-5xl" style={{ color }} aria-hidden="true" />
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
