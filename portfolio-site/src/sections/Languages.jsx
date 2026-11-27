import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp } from '../components/motion'
import { LANGUAGES } from '../data'

export default function Languages() {
  return (
    <SectionWrapper id="languages" tone="sage">
      <SectionTitle eyebrow="07 — communication" sub="Comfortable working across cultures and teams.">languages</SectionTitle>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LANGUAGES.map((l, i) => (
          <motion.div key={l.name} variants={fadeUp} custom={i} className="tile rounded-[28px] bg-cream p-6 flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <span className="label opacity-60">{l.level}</span>
              {l.cefr && <span className="chip bg-espresso text-butter">{l.cefr}</span>}
            </div>
            <p className="display text-3xl lowercase mt-8">{l.name}</p>
            <p className="text-base opacity-60 mt-1">{l.native}</p>
            <div className="mt-6 h-2 rounded-full bg-espresso/10 overflow-hidden" role="presentation">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${l.percent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-espresso"
              />
            </div>
            <p className="mt-3 text-sm opacity-60">{l.note}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
