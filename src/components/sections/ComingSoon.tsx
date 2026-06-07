import { motion } from 'framer-motion'
import { easeOut } from '../../lib/animations'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

interface ComingSoonProps {
  id: string
  label: string
  title: string
  description: string
}

export function ComingSoon({ id, label, title, description }: ComingSoonProps) {
  return (
    <Section id={id}>
      <SectionHeading label={label} title={title} description={description} />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: easeOut }}
        className="glass-card p-12 text-center"
      >
        <p className="text-text-muted text-sm uppercase tracking-widest mb-2">Coming in Phase 2</p>
        <p className="text-text-secondary max-w-md mx-auto">
          This section is scaffolded and ready. We&apos;ll build it out in the next phase of your
          portfolio rebuild.
        </p>
      </motion.div>
    </Section>
  )
}
