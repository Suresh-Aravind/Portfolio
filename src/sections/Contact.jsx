import { motion } from 'framer-motion'
import { ArrowUpRight, Clock3, Linkedin, Mail, MapPin } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import ContactForm from '../components/forms/ContactForm'
import SocialLinks from '../components/common/SocialLinks'
import { personal } from '../data/personal'

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-28" aria-label="Contact">
      <div className="container-shell">
        <SectionHeading
          label="Contact"
          title="Have an opportunity or project in mind?"
          subtitle="I am open to internships, placements and collaborative work in data analytics, business intelligence and business analysis."
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55 }}
            className="surface-card flex flex-col p-6 sm:p-8"
          >
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.07] px-3 py-1.5 text-xs font-semibold text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
              {personal.availability}
            </div>

            <h3 className="mt-7 font-heading text-2xl font-semibold text-white">Let’s build something useful.</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Email is the best way to reach me. Include a short note about the role, project or problem you are working on.
            </p>

            <ul className="mt-7 space-y-4">
              <li>
                <a href={`mailto:${personal.email}`} className="group flex items-center gap-3 text-sm text-slate-300 transition hover:text-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sky-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 break-all">{personal.email}</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-600 transition group-hover:text-sky-300" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sky-300">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                {personal.location}
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sky-300">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                </span>
                Usually responds within 1–2 days
              </li>
            </ul>

            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-sm font-semibold text-slate-200 transition hover:border-sky-300/20 hover:text-white"
            >
              <Linkedin className="h-5 w-5 text-sky-300" aria-hidden="true" />
              Connect on LinkedIn
              <ArrowUpRight className="ml-auto h-4 w-4" aria-hidden="true" />
            </a>

            <div className="mt-auto border-t border-white/10 pt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Elsewhere</p>
              <SocialLinks />
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="surface-card p-6 sm:p-8"
          >
            <div className="mb-7">
              <p className="font-heading text-xl font-semibold text-white">Send a message</p>
              <p className="mt-2 text-sm text-slate-400">Required fields are marked with an asterisk.</p>
            </div>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
