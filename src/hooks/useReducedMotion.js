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

function shouldReduceMotion() {
  if (typeof window === 'undefined') return false
  const preference = getMotionPreference()
  if (preference === 'reduce') return true
  if (preference === 'full') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(shouldReduceMotion)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReduced(shouldReduceMotion())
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
