import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const WORDS = ['Observe', 'Analyse', 'Decide']
const STORAGE_KEY = 'sa-portfolio-visited'

export default function LoadingExperience({ onComplete }) {
  const reducedMotion = useReducedMotion()
  const [hasVisited] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.sessionStorage.getItem(STORAGE_KEY) === 'true'
  })
  const [wordIndex, setWordIndex] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    window.sessionStorage.setItem(STORAGE_KEY, 'true')
    let interval
    let completionTimeout

    if (reducedMotion || hasVisited) {
      completionTimeout = window.setTimeout(() => setDone(true), hasVisited ? 200 : 400)
      return () => window.clearTimeout(completionTimeout)
    }

    const stepDuration = 520
    interval = window.setInterval(() => {
      setWordIndex((prev) => {
        if (prev >= WORDS.length - 1) {
          window.clearInterval(interval)
          completionTimeout = window.setTimeout(() => setDone(true), stepDuration)
          return prev
        }
        return prev + 1
      })
    }, stepDuration)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(completionTimeout)
    }
  }, [hasVisited, reducedMotion])

  useEffect(() => {
    if (done) {
      const timeout = setTimeout(onComplete, 500)
      return () => clearTimeout(timeout)
    }
    return undefined
  }, [done, onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-canvas"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-3">
            <span className="font-heading text-2xl font-semibold text-accent-blue sm:text-3xl">SAR</span>
            <span className="h-6 w-px bg-ink-muted/30" aria-hidden="true" />
            <div className="relative h-8 w-40 overflow-hidden sm:w-48">
              {(reducedMotion || hasVisited) ? (
                <span className="font-heading text-xl font-medium text-ink sm:text-2xl">Welcome</span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={WORDS[wordIndex]}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 font-heading text-xl font-medium text-ink sm:text-2xl"
                  >
                    {WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>
          </div>
          <span className="sr-only">Loading SURESH ARAVIND R&apos;s portfolio</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
