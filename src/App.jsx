import { Suspense, lazy, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import FloatingNavbar from './components/layout/FloatingNavbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/common/ScrollProgress'
import BackToTop from './components/common/BackToTop'
import CustomCursor from './components/common/CustomCursor'
import PageTransition from './components/common/PageTransition'
import LoadingExperience from './components/common/LoadingExperience'
import ErrorBoundary from './components/common/ErrorBoundary'
import AmbientEffects from './components/common/AmbientEffects'
import Home from './pages/Home'

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        setTimeout(() => el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }), 60)
        return
      }
    }
    window.scrollTo({ top: 0, left: 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash])

  return null
}

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-blue border-t-transparent" />
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  return (
    <>
      {loading && <LoadingExperience onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="relative min-h-screen">
          <AmbientEffects />
          <a
            href="#main-content"
            className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-full bg-accent-blue px-4 py-2 text-sm font-semibold text-base"
          >
            Skip to main content
          </a>

          <ScrollProgress />
          <CustomCursor />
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
      )}
    </>
  )
}
