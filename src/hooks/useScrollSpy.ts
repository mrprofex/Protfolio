import { useEffect, useState } from 'react'

export function useScrollSpy(sectionIds: readonly string[], offset = 120) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset
      const windowHeight = window.innerHeight

      let current = sectionIds[0] ?? ''
      let maxVisibility = 0

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          const elementBottom = offsetTop + offsetHeight
          
          // Calculate how much of the element is visible in the viewport
          const visibleTop = Math.max(offsetTop, scrollPosition - windowHeight / 2)
          const visibleBottom = Math.min(elementBottom, scrollPosition + windowHeight / 2)
          const visibleHeight = Math.max(0, visibleBottom - visibleTop)
          const visibility = visibleHeight / offsetHeight

          if (visibility > maxVisibility) {
            maxVisibility = visibility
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
