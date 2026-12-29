import { FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { SectionLabel } from './SectionLabel'

const email = 'fpelegrincardoso@gmail.com'
const whatsappUrl = 'https://wa.me/5356253084'

export function Contact() {
  return (
    <section id="contacto" className="border-t border-white/10 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Contacto</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
          ¿Tienes un proyecto en mente?
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
          Escríbeme por correo o WhatsApp y cuéntame qué necesitas.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-white sm:w-auto"
          >
            <FiMail className="shrink-0" aria-hidden="true" />
            {email}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan/60 hover:text-cyan sm:w-auto"
          >
            <FaWhatsapp className="shrink-0 text-[#25D366]" aria-hidden="true" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
