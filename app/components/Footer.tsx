export function Footer() {
  return (
    <footer className="section-rule px-5 py-6 lg:px-8">
      <div className="page-shell flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Fabián Pelegrín</span>
        <a
          href="#inicio"
          className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-cyan"
        >
          Volver al inicio <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
