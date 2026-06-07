import { type ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
}

export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`py-24 md:py-32 scroll-mt-24 ${className}`}>
      <div className="section-container">{children}</div>
    </section>
  )
}
