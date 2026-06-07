import { motion } from 'framer-motion'
import { easeOut } from '../../lib/animations'

interface SectionHeadingProps {
  label: string
  title: string
  description?: string
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="mb-12 md:mb-16"
    >
      <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent-purple mb-3">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-text-secondary text-lg max-w-2xl">{description}</p>
      )}
    </motion.div>
  )
}
