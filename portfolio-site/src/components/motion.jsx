import { motion } from 'framer-motion'
import { Blob } from './Interactive'

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
}

export const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

export const TONES = {
  cream: 'bg-cream text-espresso',
  espresso: 'bg-espresso text-cream',
  butter: 'bg-butter text-espresso',
  sage: 'bg-sage text-espresso',
  roast: 'bg-roast text-cream',
}

const BLOBS = {
  cream: ['bg-butter/60', 'bg-blush/35'],
  espresso: ['bg-mocha/30', 'bg-sage/10'],
  butter: ['bg-cream/70', 'bg-blush/30'],
  sage: ['bg-butter/50', 'bg-cream/50'],
  roast: ['bg-mocha/25', 'bg-blush/10'],
}

export function SectionWrapper({ children, id, className = '', tone = 'cream' }) {
  const [b1, b2] = BLOBS[tone] || BLOBS.cream
  return (
    <div className="px-2.5 md:px-4 py-1.5 md:py-2">
      <motion.section
        id={id}
        className={`panel grain scroll-mt-20 relative overflow-hidden ${TONES[tone]} ${className}`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        variants={stagger}
      >
        <Blob color={b1} className="w-[420px] h-[420px] -top-40 -right-32 blur-2xl" />
        <Blob color={b2} className="w-[320px] h-[320px] -bottom-32 -left-24 blur-2xl" delay={-6} />
        <div className="max-w-6xl mx-auto px-5 py-16 md:px-12 md:py-24 relative z-10">{children}</div>
      </motion.section>
    </div>
  )
}

export function SectionTitle({ children, sub, eyebrow }) {
  return (
    <motion.div variants={fadeUp} className="mb-12 md:mb-16 grid md:grid-cols-[1fr_auto] gap-4 items-end">
      <div>
        {eyebrow && <p className="label opacity-60 mb-4">{eyebrow}</p>}
        <h2 className="display text-4xl sm:text-5xl md:text-6xl lowercase">{children}<span className="opacity-40">.</span></h2>
      </div>
      {sub && <p className="text-base md:text-lg opacity-70 max-w-sm md:text-right">{sub}</p>}
    </motion.div>
  )
}
