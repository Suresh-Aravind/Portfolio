import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0])

  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      const referenceLine = window.innerHeight * 0.35
      let bestId = null
      let bestTop = -Infinity

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= referenceLine && rect.top > bestTop) {
          bestTop = rect.top
          bestId = id
        }
      }

      if (!bestId) {
        const first = document.getElementById(sectionIds[0])
        if (first) bestId = sectionIds[0]
      }

      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (nearBottom) {
        bestId = sectionIds[sectionIds.length - 1]
      }

      if (bestId) setActiveId(bestId)
    }

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds])

  return activeId
}
