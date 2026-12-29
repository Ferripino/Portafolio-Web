import type { ReactNode } from 'react'

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-sm text-cyan">
      <span className="h-px w-7 bg-cyan" aria-hidden="true" />
      {children}
    </p>
  )
}
