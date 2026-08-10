import { motion } from 'framer-motion'
import SectionLabel from '../components/common/SectionLabel'
import GlassPanel from '../components/common/GlassPanel'
import { personal, introLabels } from '../data/personal'

const floatingLabelPositions = [
  'left-[-14px] top-8 sm:left-[-22px]',
  'right-[-10px] top-1/3 sm:right-[-18px]',
  'left-1/4 bottom-[-16px]',
]

export default function Introduction() {
  return (
    <section id="profile" className="relative py-24 sm:py-28" aria-label="Professional introduction">
      <div className="container-shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-ink-muted/15 bg-gradient-to-br from-base-panel to-base-soft p-2 shadow-glass">
            <div className="flex aspect-[4/5] items-center justify-center rounded-[1.6rem] bg-gradient-to-br from-accent-blue/15 via-base-panel to-accent-emerald/10">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-ink-muted/20 bg-base/60 font-heading text-4xl font-bold text-ink">
                SAR
              </div>
            </div>
          </div>

          {introLabels.map((label, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
              className={`absolute ${floatingLabelPositions[index]}`}
            >
              <GlassPanel className="px-4 py-2">
                <span className="font-heading text-xs font-semibold uppercase tracking-wide text-accent-emerald">
                  {label}
                </span>
              </GlassPanel>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex flex-col gap-6">
          <SectionLabel>More Than Numbers</SectionLabel>

          <div className="flex flex-col gap-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {personal.introduction.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="max-w-prose"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="border-l-2 border-accent-blue py-1 pl-5 font-heading text-lg font-medium italic text-ink sm:text-xl"
          >
            &ldquo;{personal.valueStatement}&rdquo;
          </motion.blockquote>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-2 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-ink-muted/10 bg-base-panel/40 p-6 sm:grid-cols-3"
          >
            {personal.infoGrid.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-ink">{item.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
