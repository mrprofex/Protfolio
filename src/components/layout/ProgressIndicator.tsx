import { motion } from 'framer-motion'
import { navLinks } from '../../data/profile'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const sectionIds = navLinks.map((link) => link.id)

export function ProgressIndicator() {
  const activeId = useScrollSpy(sectionIds)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-full glass">
      {navLinks.map((link) => (
        <motion.button
          key={link.id}
          onClick={() => scrollToSection(link.id)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            activeId === link.id
              ? 'w-8 bg-accent-indigo'
              : 'bg-white/20 hover:bg-white/30'
          }`}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          title={link.label}
        />
      ))}
    </div>
  )
}
