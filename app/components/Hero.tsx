import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export function Hero() {
  return (
    <section id="inicio" className="grid-bg relative flex min-h-[min(820px,100svh)] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32">
      <div className="relative z-10 hero-layout mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.75fr)_minmax(280px,.55fr)] lg:gap-16">
        <div className="animate-rise">
          <p className="mb-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[.22em] text-cyan sm:text-sm sm:tracking-[.28em]">
            <span className="h-px w-8 bg-cyan" /> Hola, soy Fabián Pelegrín
          </p>
          <h1 className="hero-heading max-w-4xl text-balance font-display text-[clamp(2.8rem,9vw,5rem)] font-bold leading-[1.02] tracking-[-.055em] text-white sm:text-7xl lg:text-[4.5rem] xl:text-[4.75rem]">
            Construyo productos <span className="gradient-text">digitales</span> con intención.
          </h1>
          <div className="mt-6 flex items-center gap-3 font-mono text-xs text-slate-400 sm:text-sm">
            <span className="h-px w-8 shrink-0 bg-cyan/70" />
            <span>Desarrollador Full Stack <span className="text-cyan/70">/</span> Next.js</span>
          </div>
          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-400 sm:mt-7 sm:text-lg sm:leading-8">
            Creo interfaces rápidas, accesibles y memorables combinando ingeniería frontend, diseño de producto e inteligencia artificial.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9 sm:gap-4">
            <a href="#proyectos" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-background shadow-[0_8px_30px_rgba(0,212,255,.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_34px_rgba(0,212,255,.23)] active:translate-y-0">
              Ver proyectos <FiArrowDownRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a href="#contacto" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[.03] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-cyan/[.06] hover:text-cyan active:translate-y-0">
              Hablemos <FaWhatsapp aria-hidden="true" />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[.18em] text-slate-500 sm:mt-16 sm:gap-x-9 sm:pt-6 sm:text-xs">
            <span>Frontend</span><span>Producto</span><span>IA aplicada</span>
          </div>
        </div>

        <aside aria-label="Mi enfoque de desarrollo" className="glass neon-border hero-visual relative mx-auto w-full max-w-md overflow-hidden rounded-2xl p-5 sm:p-6 lg:mt-10 lg:max-w-none">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-cyan" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/10" /></div>
            <span className="font-mono text-[10px] uppercase tracking-[.2em] text-slate-500">Enfoque / 2026</span>
          </div>
          <div className="py-6 font-mono text-sm leading-7 sm:py-8">
            <p className="text-slate-500">const <span className="text-cyan">enfoque</span> = {'{'}</p>
            <p className="pl-5 text-slate-400">diseño: <span className="text-white">&quot;con intención&quot;</span>,</p>
            <p className="pl-5 text-slate-400">ingeniería: <span className="text-white">&quot;rápida y accesible&quot;</span>,</p>
            <p className="pl-5 text-slate-400">producto: <span className="text-white">&quot;hecho para personas&quot;</span></p>
            <p className="text-slate-500">{'}'}</p>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
            {['Next.js', 'TypeScript', 'React', 'IA'].map((item) => <span key={item} className="rounded-full border border-cyan/15 bg-cyan/[.05] px-3 py-1.5 font-mono text-[10px] text-slate-300">{item}</span>)}
          </div>
          <a href="#proyectos" className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-cyan/80 transition-colors hover:text-cyan">
            Explorar proyectos <FiArrowUpRight aria-hidden="true" />
          </a>
        </aside>
      </div>
    </section>
  )
}
