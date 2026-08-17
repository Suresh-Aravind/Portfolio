import { useState } from 'react'
import SectionHeading from '../components/common/SectionHeading'
import CertificateCard from '../components/cards/CertificateCard'
import { certifications } from '../data/certifications'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function Certifications() {
  const [showAll, setShowAll] = useState(false)
  const visibleCertifications = showAll ? certifications : certifications.slice(0, 6)

  return (
    <section id="certifications" className="relative py-24 sm:py-28" aria-label="Certifications">
      <div className="container-shell">
        <SectionHeading
          label="Certifications"
          title="Continuous Learning"
          subtitle="Certifications that back up the tools and methods I use day to day."
          className="mb-14"
        />

        <div className="flex flex-wrap justify-center gap-6">
          {visibleCertifications.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: 'easeOut' }}
              className="flex w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]"
            >
              <CertificateCard certificate={certificate} className="w-full" />
            </motion.div>
          ))}
        </div>

        {certifications.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setShowAll((value) => !value)} className="button-secondary" aria-expanded={showAll}>
              {showAll ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
              {showAll ? 'Show fewer credentials' : `View all ${certifications.length} credentials`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
