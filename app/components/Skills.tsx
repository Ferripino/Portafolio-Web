import { SiNextdotjs, SiTypescript, SiReact, SiTailwindcss, SiGit, SiGithub, SiPython, SiFastapi, SiSupabase } from 'react-icons/si'
import type { IconType } from 'react-icons'
import { SectionLabel } from './SectionLabel'

type SkillGroup = {
  label: string
  skills: { name: string; Icon: IconType }[]
}

const groups: SkillGroup[] = [
  {
    label: 'Frontend',
    skills: [
      { name: 'Next.js', Icon: SiNextdotjs },
      { name: 'React', Icon: SiReact },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
    ],
  },
  {
    label: 'Backend y datos',
    skills: [
      { name: 'Python', Icon: SiPython },
      { name: 'FastAPI', Icon: SiFastapi },
      { name: 'Supabase', Icon: SiSupabase },
    ],
  },
  {
    label: 'Herramientas',
    skills: [
      { name: 'Git', Icon: SiGit },
      { name: 'GitHub', Icon: SiGithub },
    ],
  },
]

export function Skills() {
  return (
    <section id="habilidades" className="border-t border-white/10 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Habilidades</SectionLabel>
        <h2 className="mt-3 text-balance font-display text-3xl font-semibold text-white sm:text-4xl">Las tecnologías con las que trabajo</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.label} className="border-t border-white/10 pt-5">
              <h3 className="font-mono text-xs text-cyan">{group.label}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {group.skills.map(({ name, Icon }) => (
                  <li key={name} className="flex items-center gap-3 text-sm text-slate-200">
                    <Icon className="shrink-0 text-lg text-slate-400" aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
