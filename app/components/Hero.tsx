import { FiArrowDown, FiArrowDownRight, FiCornerLeftUp, FiDatabase, FiLayers, FiMonitor, FiServer } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { SiNextdotjs, SiReact, SiFastapi, SiPython, SiSupabase, SiPostgresql } from 'react-icons/si'
import type { IconType } from 'react-icons'

type Tool = { name: string; Icon: IconType; color: string }

type Layer = { name: string; purpose: string; Icon: IconType; tools: Tool[] }

const layers: Layer[] = [
  {
    name: 'Interfaz',
    purpose: 'Lo que se ve y se usa.',
    Icon: FiMonitor,
    tools: [
      { name: 'Next.js', Icon: SiNextdotjs, color: '#f8fafc' },
      { name: 'React', Icon: SiReact, color: '#61dafb' },
    ],
  },
  {
    name: 'API',
    purpose: 'La lógica del sistema.',
    Icon: FiServer,
    tools: [
      { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
      { name: 'Python', Icon: SiPython, color: '#4b8bbe' },
    ],
  },
  {
    name: 'Datos',
    purpose: 'Donde viven los datos.',
    Icon: FiDatabase,
    tools: [
      { name: 'Supabase', Icon: SiSupabase, color: '#3ecf8e' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#6d9be6' },
    ],
  },
]

const links = ['petición', 'consulta']

export function Hero() {
  return (
    <section id="inicio" className="grid-bg relative flex min-h-[min(820px,100svh)] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32">
      <div className="hero-layout relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.75fr)_minmax(280px,.55fr)] lg:gap-16">
        <div className="animate-rise">
          <p className="mb-6 flex items-center gap-3 font-mono text-sm text-cyan">
            <span className="h-px w-7 bg-cyan" aria-hidden="true" />
            Hola, soy Fabián Pelegrín
          </p>
          <h1 className="hero-heading max-w-4xl text-balance font-display text-[clamp(2.8rem,9vw,5rem)] font-bold leading-[1.02] tracking-[-.055em] text-white sm:text-7xl lg:text-[4.5rem] xl:text-[4.75rem]">
            Construyo productos <span className="text-cyan">digitales</span> con intención.
          </h1>
          <p className="mt-6 flex items-center gap-3 font-mono text-xs text-slate-400 sm:text-sm">
            <span className="h-px w-8 shrink-0 bg-cyan/70" aria-hidden="true" />
            Desarrollador Full Stack <span className="text-cyan/70">/</span> Next.js
          </p>
          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-400 sm:mt-7 sm:text-lg sm:leading-8">
            Desarrollo aplicaciones web con Next.js y TypeScript. Para APIs y datos trabajo con Python, FastAPI y Supabase.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9 sm:gap-4">
            <a href="#proyectos" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-white">
              Ver proyectos <FiArrowDownRight aria-hidden="true" />
            </a>
            <a href="#contacto" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan/60 hover:text-cyan">
              Hablemos <FaWhatsapp aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside aria-labelledby="hero-diagram-title" className="hero-visual relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-surface p-5 sm:p-6 lg:mt-10 lg:max-w-none">
          <div className="border-b border-white/10 pb-3.5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs text-cyan">arquitectura</p>
              <FiLayers className="text-sm text-cyan/70" aria-hidden="true" />
            </div>
            <h2 id="hero-diagram-title" className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
              De la interfaz a los datos
            </h2>
          </div>

          <div className="relative mt-3.5 flex flex-col pr-4">
            {layers.map(({ name, purpose, Icon, tools }, index) => (
              <div key={name}>
                {index > 0 && (
                  <div className="relative h-9" aria-hidden="true">
                    <span className="absolute left-[29px] top-0 h-[19px] w-px -translate-x-1/2 bg-cyan/30" />
                    <FiArrowDown className="absolute left-[29px] top-[18px] -translate-x-1/2 text-sm text-cyan/70" />
                    <span className="absolute left-[46px] top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">
                      {links[index - 1]}
                    </span>
                  </div>
                )}
                <div className="rounded-xl border border-white/10 bg-background/60 p-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan/25 bg-cyan/[.08] text-cyan">
                      <Icon className="text-sm" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">{name}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-5 text-slate-400">{purpose}</p>
                  <ul className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-slate-300">
                    {tools.map(({ name: tool, Icon: ToolIcon, color }) => (
                      <li key={tool} className="flex items-center gap-1.5">
                        <ToolIcon className="text-xs" style={{ color }} aria-hidden="true" />
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            <div className="pointer-events-none absolute bottom-3 right-0 top-[29px] w-4" aria-hidden="true">
              <FiCornerLeftUp className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 text-base text-slate-500" />
              <span className="absolute bottom-0 left-1/2 top-0 -translate-x-1/2 border-l border-dashed border-white/20" />
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-5 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">
            <span className="flex items-center gap-1.5">
              <FiArrowDown className="text-sm text-cyan/70" aria-hidden="true" />
              petición
            </span>
            <span className="flex items-center gap-1.5">
              <FiCornerLeftUp className="text-sm text-slate-400" aria-hidden="true" />
              respuesta
            </span>
          </div>
        </aside>
      </div>
    </section>
  )
}
