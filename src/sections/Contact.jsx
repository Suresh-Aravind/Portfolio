import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import GlassPanel from '../components/common/GlassPanel'
import SocialLinks from '../components/common/SocialLinks'
import ContactForm from '../components/forms/ContactForm'
import { personal } from '../data/personal'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useIsDesktop } from '../hooks/useMediaQuery'

const ParticleBackground = lazy(() => import('../components/three/ParticleBackground'))

export default function Contact() {
  const reducedMotion = useReducedMotion()
  const isDesktop = useIsDesktop()

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28" aria-label="Contact">
      {!reducedMotion && (
        <Suspense fallback={null}>
          <ParticleBackground
            density={isDesktop ? 260 : 110}
            className="pointer-events-none absolute inset-0 opacity-70"
          />
        </Suspense>
      )}

      <div className="container-shell relative">
        <SectionHeading
          label="Contact"
          title="Let's Start a Conversation"
          subtitle={`I am open to internships, placement opportunities and collaborative projects in Data Analytics, Business Analysis and Artificial Intelligence.`}
          align="center"
          className="mb-14 items-center text-center"
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlassPanel className="flex h-full flex-col gap-6 p-7 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-accent-emerald/15 px-3 py-1.5 text-xs font-semibold text-accent-emerald">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-accent-emerald" />
                  {personal.availability}
                </span>
              </div>

              <ul className="flex flex-col gap-4">
                <li className="flex items-center gap-3 text-sm text-ink-muted">
                  <MapPin className="h-4 w-4 shrink-0 text-accent-blue" aria-hidden="true" />
                  {personal.location}
                </li>
                <li className="flex items-center gap-3 text-sm text-ink-muted">
                  <Phone className="h-4 w-4 shrink-0 text-accent-blue" aria-hidden="true" />
                  <a href={`tel:+91${personal.phone}`} className="hover:text-ink">
                    {personal.phoneDisplay}
                  </a>
                </li>
                <li className="text-sm">
                  <a
                    href={personal.emailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open Gmail to email Suresh Aravind at ${personal.email}`}
                    className="group inline-flex max-w-full items-center gap-3 rounded-xl bg-gradient-to-r from-red-400 via-orange-300 to-yellow-300 px-3.5 py-2.5 font-semibold text-slate-950 shadow-[0_10px_28px_-14px_rgba(248,113,113,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:from-red-300 hover:via-orange-200 hover:to-yellow-200 hover:shadow-[0_14px_32px_-14px_rgba(250,204,21,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:translate-y-0"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-950/10">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 break-all">{personal.email}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>

              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-[#0A66C2]/35 bg-gradient-to-br from-[#0A66C2]/15 via-white/[0.04] to-accent-blue/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A66C2]/65 hover:shadow-[0_18px_50px_-20px_rgba(10,102,194,0.75)] focus-visible:outline-none"
                aria-label="Open SURESH ARAVIND R's LinkedIn profile"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0A66C2] text-white shadow-[0_10px_28px_-12px_rgba(10,102,194,0.9)]">
                      <Linkedin className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-semibold text-ink">LinkedIn Profile</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        View my professional profile, experience and latest details.
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-accent-blue transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <p className="mt-4 break-all text-xs font-medium text-[#70B5F9]">
                  linkedin.com/in/suresh-aravind-429162370
                </p>
              </a>

              <div className="mt-auto pt-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">Find me on</p>
                <SocialLinks />
              </div>
            </GlassPanel>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlassPanel className="p-7 sm:p-8">
              <ContactForm />
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
