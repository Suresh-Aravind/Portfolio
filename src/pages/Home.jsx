import { motion } from 'framer-motion'
import Seo from '../components/common/Seo'
import ErrorBoundary from '../components/common/ErrorBoundary'
import Hero from '../sections/Hero'
import Dashboards from '../sections/Dashboards'
import Projects from '../sections/Projects'
import Skills from '../sections/Skills'
import Experience from '../sections/Experience'
import Introduction from '../sections/Introduction'
import Education from '../sections/Education'
import Certifications from '../sections/Certifications'
import Contact from '../sections/Contact'
import { useReducedMotion } from '../hooks/useReducedMotion'

const sections = [
  Hero,
  Dashboards,
  Projects,
  Skills,
  Experience,
  Introduction,
  Education,
  Certifications,
  Contact,
]

export default function Home() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      <Seo
        title="SURESH ARAVIND R | Data Analyst & BI Developer"
        description="Portfolio of SURESH ARAVIND R, a Data Analyst and BI Developer creating Power BI dashboards, data analysis and practical business systems."
        path="/"
      />
      {sections.map((SectionComponent, index) => (
        <motion.div
          key={SectionComponent.name}
          className={index % 2 === 0 ? 'section-wrap' : 'section-wrap section-wrap--tinted'}
          initial={reducedMotion || index === 0 ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.16, 1, 0.3, 1] }}
        >
          <ErrorBoundary>
            <SectionComponent />
          </ErrorBoundary>
        </motion.div>
      ))}
    </>
  )
}
