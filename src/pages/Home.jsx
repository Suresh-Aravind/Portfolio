import { motion } from 'framer-motion'
import Seo from '../components/common/Seo'
import ErrorBoundary from '../components/common/ErrorBoundary'
import Hero from '../sections/Hero'
import Introduction from '../sections/Introduction'
import CareerFocus from '../sections/CareerFocus'
import Skills from '../sections/Skills'
import Dashboards from '../sections/Dashboards'
import Experience from '../sections/Experience'
import Education from '../sections/Education'
import Process from '../sections/Process'
import Certifications from '../sections/Certifications'
import Contact from '../sections/Contact'
import { useReducedMotion } from '../hooks/useReducedMotion'

const sections = [
  Hero,
  Introduction,
  CareerFocus,
  Skills,
  Dashboards,
  Experience,
  Education,
  Process,
  Certifications,
  Contact,
]

export default function Home() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      <Seo
        title="SURESH ARAVIND R | Data Analyst and Business Analyst"
        description="Professional portfolio of SURESH ARAVIND R, an Artificial Intelligence and Data Science student specialising in Power BI, SQL, Python, data analytics, business analysis and dashboard development."
        path="/"
      />
      {sections.map((SectionComponent, index) => (
        <motion.div
          key={SectionComponent.name}
          className={`portfolio-slide portfolio-slide--${index % 4}`}
          initial={reducedMotion || index === 0 ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="portfolio-slide__visual" aria-hidden="true">
            <span className="portfolio-slide__ring portfolio-slide__ring--outer" />
            <span className="portfolio-slide__ring portfolio-slide__ring--inner" />
            <span className="portfolio-slide__core" />
          </div>
          <ErrorBoundary>
            <SectionComponent />
          </ErrorBoundary>
        </motion.div>
      ))}
    </>
  )
}
