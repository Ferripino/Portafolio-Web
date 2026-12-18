import Image from 'next/image'

const skills = [
  { name: 'HTML5', icon: '/icons/html5.svg' },
  { name: 'CSS3', icon: '/icons/css3.svg' },
  { name: 'JavaScript', icon: '/icons/javascript.svg' },
  { name: 'React', icon: '/icons/react-wordmark.svg' },
  { name: 'Git', icon: '/icons/git.svg' },
  { name: 'Tailwind CSS', icon: '/icons/tailwindcss-dark.svg' },
  { name: 'Node.js', icon: '/icons/nodejs.svg' },
]

export function Skills() {
  return (
    <section id="habilidades" className="section-rule px-5 py-20 sm:py-24 lg:px-8">
      <div className="page-shell">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan sm:text-sm">
            Tecnologías
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.045em] text-foreground text-balance sm:text-6xl">
            Tecnologías que <span className="text-cyan">domino.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            Herramientas y tecnologías modernas para crear experiencias web.
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map(({ name, icon }) => (
            <li
              key={name}
              className="glass flex min-h-28 items-center gap-4 rounded-xl px-4 py-5 transition-colors duration-300 hover:border-cyan/35 sm:min-h-32 sm:px-5"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-foreground/10 bg-background/60 p-2.5 sm:size-14">
                <Image src={icon} alt="" width={40} height={40} loading="eager" className="size-full object-contain" />
              </span>
              <span className="text-sm font-medium text-foreground sm:text-base">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
