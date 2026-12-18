import { SiNextdotjs, SiTypescript, SiReact, SiTailwindcss, SiGit, SiGithub, SiPython, SiFastapi, SiSupabase } from 'react-icons/si'
import type { IconType } from 'react-icons'

const skills: { name: string; Icon: IconType; className: string; iconClass: string }[] = [
  { name: 'Next.js', Icon: SiNextdotjs, className: 'border-white/20 bg-black/30 hover:border-white/50', iconClass: 'text-white' },
  { name: 'TypeScript', Icon: SiTypescript, className: 'border-[#3178c6]/50 bg-[#3178c6]/10 hover:border-[#3178c6]', iconClass: 'text-[#5b9bd5]' },
  { name: 'React', Icon: SiReact, className: 'border-[#61dafb]/40 bg-[#61dafb]/10 hover:border-[#61dafb]', iconClass: 'text-[#61dafb]' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, className: 'border-cyan/40 bg-cyan/10 hover:border-cyan', iconClass: 'text-cyan' },
  { name: 'Git', Icon: SiGit, className: 'border-[#f05032]/40 bg-[#f05032]/10 hover:border-[#f05032]', iconClass: 'text-[#f05032]' },
  { name: 'GitHub', Icon: SiGithub, className: 'border-white/20 bg-white/5 hover:border-white/50', iconClass: 'text-white' },
  { name: 'Python', Icon: SiPython, className: 'border-[#3776ab]/40 bg-[#3776ab]/10 hover:border-[#3776ab]', iconClass: 'text-[#3776ab]' },
  { name: 'FastAPI', Icon: SiFastapi, className: 'border-[#009688]/40 bg-[#009688]/10 hover:border-[#009688]', iconClass: 'text-[#009688]' },
  { name: 'Supabase', Icon: SiSupabase, className: 'border-[#3ecf8e]/40 bg-[#3ecf8e]/10 hover:border-[#3ecf8e]', iconClass: 'text-[#3ecf8e]' },
]

export function Skills() {
  return <section id="habilidades" className="border-t border-white/10 px-5 py-24 lg:px-8"><div className="mx-auto max-w-6xl"><p className="font-mono text-sm uppercase tracking-[.25em] text-cyan">Stack principal</p><h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-5xl">Herramientas para <span className="gradient-text">crear mejor.</span></h2><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skills.map(({ name, Icon, className, iconClass }, index) => <div key={name} className={`glass neon-border animate-rise rounded-2xl p-7 transition duration-500 hover:-translate-y-3 hover:shadow-[0_0_32px_rgba(0,212,255,.15)] ${className}`} style={{ animationDelay: `${index * 80}ms` }}><Icon className={`mb-7 text-5xl ${iconClass}`} aria-hidden="true" /><h3 className="font-display text-lg font-semibold text-white">{name}</h3></div>)}</div></div></section>
}
