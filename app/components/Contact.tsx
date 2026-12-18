import { FiArrowUpRight, FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export function Contact() {
  return (
    <section id="contacto" className="section-rule px-5 py-20 sm:py-24 lg:px-8">
      <div className="page-shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-cyan sm:text-sm">
            Contacto
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-[-0.045em] text-foreground text-balance sm:text-6xl">
            ¿Tienes una idea? <span className="gradient-text">Hagámosla real.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted">
            Cuéntame qué tienes en mente y conversemos sobre cómo llevarlo a la web.
          </p>
        </div>

        <div className="glass neon-border rounded-2xl p-5 sm:p-7">
          <a
            href="mailto:fpelegrincardoso@gmail.com"
            className="group flex min-h-12 items-center justify-between gap-4 border-b border-foreground/10 pb-5 text-sm sm:text-base"
          >
            <span className="flex shrink-0 items-center gap-3 text-muted">
              <FiMail className="text-cyan" aria-hidden="true" /> Correo
            </span>
            <span className="flex min-w-0 items-center gap-2 text-right text-foreground transition-colors group-hover:text-cyan">
              <span className="break-all">fpelegrincardoso@gmail.com</span>
              <FiArrowUpRight className="shrink-0" aria-hidden="true" />
            </span>
          </a>
          <a
            href="https://wa.me/+5356253084"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm font-medium text-foreground transition duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan"
          >
            <FaWhatsapp aria-hidden="true" className="text-cyan transition-transform group-hover:scale-110" />
            Escribirme por WhatsApp
            <FiArrowUpRight aria-hidden="true" className="text-xs" />
          </a>
        </div>
      </div>
    </section>
  )
}
