import { useEffect, useState } from 'react'

const MOTION_PREFERENCE_KEY = 'sa-motion-preference'

export function getMotionPreference() {
  if (typeof window === 'undefined') return 'system'
  const preference = window.localStorage.getItem(MOTION_PREFERENCE_KEY)
  return preference === 'reduce' || preference === 'full' ? preference : 'system'
}

export function setMotionPreference(preference) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(MOTION_PREFERENCE_KEY, preference)
  window.dispatchEvent(new Event('sa-motion-preference-change'))
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      const preference = getMotionPreference()
      if (preference === 'reduce') {
        setReduced(true)
        return
      }
      if (preference === 'full') {
        setReduced(false)
        return
      }
      setReduced(query.matches)
    }

    update()
    const handler = () => update()
    const preferenceHandler = () => update()

    query.addEventListener('change', handler)
    window.addEventListener('sa-motion-preference-change', preferenceHandler)
    return () => {
      query.removeEventListener('change', handler)
      window.removeEventListener('sa-motion-preference-change', preferenceHandler)
    }
  }, [])

  return reduced
}
