import SectionHeading from '../components/common/SectionHeading'
import CertificateCard from '../components/cards/CertificateCard'
import { certifications } from '../data/certifications'
import { motion } from 'framer-motion'

const floatingLetters = [
  { text: 'DATA', className: 'left-6 top-10 text-accent-blue/15' },
  { text: 'ANALYTICS', className: 'right-8 top-16 text-accent-emerald/15' },
  { text: 'INSIGHT', className: 'left-10 bottom-12 text-accent-amber/15' },
  { text: 'LEARN', className: 'right-12 bottom-10 text-violet-400/15' },
]

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden py-24 sm:py-28" aria-label="Certifications">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.1),transparent_26%),radial-gradient(circle_at_80%_12%,rgba(16,185,129,0.08),transparent_24%),radial-gradient(circle_at_70%_88%,rgba(251,191,36,0.07),transparent_22%)]" />
      {floatingLetters.map((letter, index) => (
        <motion.span
          key={letter.text}
          aria-hidden="true"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: index * 0.12 }}
          className={`pointer-events-none absolute hidden select-none font-heading text-5xl font-black tracking-[0.35em] sm:block ${letter.className}`}
        >
          {letter.text}
        </motion.span>
      ))}

      <div className="container-shell relative">
        <SectionHeading
          label="Certifications"
          title="Continuous Learning"
          subtitle="Certifications that back up the tools and methods I use day to day."
          className="mb-14"
        />

        <div className="grid auto-rows-fr items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {certifications.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </div>
      </div>
    </section>
  )
}
