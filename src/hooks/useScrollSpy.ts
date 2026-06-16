import { useEffect, useState } from 'react'

export function useScrollSpy(sectionIds: readonly string[], offset = 120) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset

      let current = sectionIds[0] ?? ''
      let minDistance = Infinity

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          const elementCenter = offsetTop + offsetHeight / 2
          const viewportCenter = scrollPosition
          const distance = Math.abs(elementCenter - viewportCenter)

          if (distance < minDistance) {
            minDistance = distance
            current = id
          }
        }
      }

      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds, offset])

  return activeId
}
