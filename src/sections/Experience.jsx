import SectionHeading from '../components/common/SectionHeading'
import Timeline from '../components/cards/Timeline'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="journey" className="relative py-24 sm:py-28" aria-label="Professional experience">
      <div className="container-shell">
        <SectionHeading label="Experience" title="Professional Journey" className="mb-14" />
        <Timeline items={experience} />
      </div>
    </section>
  )
}
