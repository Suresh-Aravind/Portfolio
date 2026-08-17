import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import FloatingNavbar from './components/layout/FloatingNavbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/common/ScrollProgress'
import BackToTop from './components/common/BackToTop'
import PageTransition from './components/common/PageTransition'
import ErrorBoundary from './components/common/ErrorBoundary'
import Home from './pages/Home'
import { useReducedMotion } from './hooks/useReducedMotion'

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToHash() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }), 60)
        return
      }
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [location.pathname, location.hash, reducedMotion])

  return null
}

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center" role="status" aria-live="polite">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-blue border-t-transparent" />
      <span className="sr-only">Loading page</span>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'never'}>
      <div className="relative min-h-screen">
        <a
          href="#main-content"
          className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-full bg-accent-blue px-4 py-2 text-sm font-semibold text-slate-950"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <FloatingNavbar />
        <ScrollToHash />

        <main id="main-content">
          <Suspense fallback={<PageFallback />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <ErrorBoundary>
                      <PageTransition>
                        <Home />
                      </PageTransition>
                    </ErrorBoundary>
                  }
                />
                <Route
                  path="/projects/:projectId"
                  element={
                    <ErrorBoundary>
                      <PageTransition>
                        <ProjectDetails />
                      </PageTransition>
                    </ErrorBoundary>
                  }
                />
                <Route
                  path="*"
                  element={
                    <ErrorBoundary>
                      <PageTransition>
                        <NotFound />
                      </PageTransition>
                    </ErrorBoundary>
                  }
                />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
