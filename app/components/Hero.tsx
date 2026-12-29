import { FiArrowDownRight } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const stack = [
  { area: 'frontend', tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { area: 'backend', tools: ['Python', 'FastAPI'] },
  { area: 'datos', tools: ['Supabase', 'PostgreSQL'] },
]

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

        <aside aria-label="Stack técnico" className="hero-visual relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-surface p-5 sm:p-6 lg:mt-10 lg:max-w-none">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-mono text-xs text-cyan">stack</span>
            <span className="font-mono text-xs text-slate-400">Fabián Pelegrín</span>
          </div>
          <dl className="flex flex-col gap-4 py-5 font-mono text-[13px] leading-6 sm:py-6 sm:text-sm">
            {stack.map(({ area, tools }) => (
              <div key={area}>
                <dt className="text-slate-400">{area}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-slate-100">
                  {tools.map((tool) => (
                    <span key={tool} className="whitespace-nowrap">{tool}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
