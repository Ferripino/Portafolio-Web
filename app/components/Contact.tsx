import { FiArrowUpRight, FiMail } from 'react-icons/fi'
import { FaGithub, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa'

const contactLinks = [
  { label: 'WhatsApp', href: 'https://wa.me/+5356253084', Icon: FaWhatsapp },
  { label: 'GitHub', href: 'https://github.com/Ferripino', Icon: FaGithub },
  { label: 'Telegram', href: 'https://t.me/ElFerri09', Icon: FaTelegramPlane },
]

export function Contact() {
  return (
    <section id="contacto" className="section-rule py-20 sm:py-28">
      <div className="page-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl font-medium leading-[1.05] tracking-[-.04em] text-foreground text-balance sm:text-6xl">Hablemos de lo que quieres <span className="text-gradient">construir.</span></h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted">¿Tienes una idea, un producto o una colaboración en mente? Escríbeme y lo conversamos.</p>
        </div>
        <div className="card-surface rounded-3xl p-6 sm:p-9">
          <a href="mailto:fpelegrincardoso@gmail.com" className="group flex items-center justify-between gap-4 border-b border-foreground/10 pb-6 text-sm sm:text-base">
            <span className="flex items-center gap-3 text-muted"><FiMail className="text-accent" aria-hidden="true" /> Correo electrónico</span>
            <span className="flex items-center gap-2 text-foreground transition group-hover:text-accent">fpelegrincardoso@gmail.com <FiArrowUpRight aria-hidden="true" /></span>
          </a>
          <p className="eyebrow mt-7">También puedes encontrarme en</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {contactLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={`Abrir ${label} en una nueva pestaña`} className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm text-foreground transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/5 hover:text-accent">
                  <Icon aria-hidden="true" className="text-base transition-transform group-hover:scale-110" /> {label} <FiArrowUpRight aria-hidden="true" className="text-xs" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
