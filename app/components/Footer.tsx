export function Footer() {
  return (
    <footer className="section-rule py-6">
      <div className="page-shell flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Fabián Pelegrín</span>
        <a href="#inicio" className="inline-flex items-center gap-2 transition hover:text-accent">Volver al inicio <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  )
}
