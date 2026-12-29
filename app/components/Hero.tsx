import { FiArrowDown, FiArrowDownRight, FiCornerLeftUp, FiDatabase, FiMonitor, FiServer } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const layers = [
  {
    name: 'Interfaz',
    purpose: 'La cara visible del producto.',
    tools: 'Next.js · React',
    Icon: FiMonitor,
  },
  {
    name: 'API',
    purpose: 'La lógica que conecta las partes.',
    tools: 'FastAPI · Python',
    Icon: FiServer,
  },
  {
    name: 'Datos',
    purpose: 'Donde vive la información.',
    tools: 'Supabase · PostgreSQL',
    Icon: FiDatabase,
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
          <div className="border-b border-white/10 pb-4">
            <p className="font-mono text-xs text-cyan">arquitectura</p>
            <h2 id="hero-diagram-title" className="mt-2 font-display text-lg font-semibold leading-snug text-white">
              De la interfaz a los datos
            </h2>
          </div>

          <div className="relative mt-5 flex flex-col pr-5">
            {layers.map(({ name, purpose, tools, Icon }, index) => (
              <div key={name}>
                {index > 0 && (
                  <div className="flex h-8 items-center gap-3" aria-hidden="true">
                    <span className="flex h-full w-10 justify-center">
                      <span className="h-full w-px bg-cyan/35" />
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">
                      <FiArrowDown className="text-sm text-cyan/70" />
                      {links[index - 1]}
                    </span>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan/25 bg-cyan/[.06] text-cyan">
                    <Icon className="text-lg" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <h3 className="font-display text-base font-semibold text-white">{name}</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-400">{purpose}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-cyan/80">{tools}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="pointer-events-none absolute bottom-0 right-0 top-5 w-5" aria-hidden="true">
              <FiCornerLeftUp className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 text-base text-slate-500" />
              <span className="absolute bottom-0 left-1/2 top-0 -translate-x-1/2 border-l border-dashed border-white/20" />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">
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
