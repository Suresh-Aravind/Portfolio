import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Compass } from 'lucide-react'
import Seo from '../components/common/Seo'
import MagneticButton from '../components/common/MagneticButton'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | SURESH ARAVIND R"
        description="The page you are looking for could not be found."
        path="/404"
        noIndex
      />
      <section className="relative flex min-h-screen items-center justify-center px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-lg flex-col items-center text-center"
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-emerald/20">
            <Compass className="h-8 w-8 text-accent-blue" aria-hidden="true" />
          </div>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.28em] text-accent-blue">
            404 / Not Found
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold text-ink sm:text-5xl">Off the dashboard</h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-muted">
            This page does not exist, or the insight you were looking for has moved. Let&rsquo;s get you back to
            something useful.
          </p>
          <MagneticButton as={Link} to="/" className="mt-8">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </MagneticButton>
        </motion.div>
      </section>
    </>
  )
}
