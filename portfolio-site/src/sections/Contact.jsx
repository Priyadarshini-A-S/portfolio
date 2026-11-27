import { motion } from 'framer-motion'
import { fadeUp, stagger } from '../components/motion'
import { Phone, Mail, ArrowUpRight } from 'lucide-react'
import { FiLinkedin, FiGithub } from 'react-icons/fi'
import { PERSONAL } from '../data'

const links = [
  { href: PERSONAL.phoneHref, Icon: Phone, label: 'phone', value: PERSONAL.phone },
  { href: PERSONAL.linkedin, Icon: FiLinkedin, label: 'linkedin', value: 'priyadarshini-a-s', external: true },
  { href: PERSONAL.github, Icon: FiGithub, label: 'github', value: 'Priyadarshini-A-S', external: true },
]

export default function Contact() {
  return (
    <div className="px-2.5 md:px-4 py-1.5 md:py-2">
      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="panel grain scroll-mt-20 bg-butter text-espresso overflow-hidden"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-5 py-16 md:px-12 md:py-24">
          <motion.p variants={fadeUp} className="label opacity-60 mb-6">09 — contact</motion.p>
          <motion.h2 variants={fadeUp} className="display lowercase text-5xl sm:text-6xl md:text-8xl leading-[0.9]">
            let's build<br />something<br /><span className="text-mocha">intelligent.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-8 max-w-xl text-lg text-espresso/75 leading-relaxed">
            I'm open to AI/ML engineering internships, research collaborations and projects where models meet real users. The fastest way to reach me is email.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href={`mailto:${PERSONAL.email}`}
            className="group mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-espresso text-cream p-6 md:p-8 hover:bg-roast transition-colors"
          >
            <span className="flex items-center gap-4 min-w-0">
              <span className="w-12 h-12 rounded-full bg-butter text-espresso flex items-center justify-center shrink-0"><Mail size={20} /></span>
              <span className="min-w-0">
                <span className="label text-cream/50 block">email</span>
                <span className="font-display font-bold text-base sm:text-xl md:text-3xl break-all">{PERSONAL.email}</span>
              </span>
            </span>
            <ArrowUpRight size={28} className="text-butter group-hover:rotate-45 transition-transform" />
          </motion.a>

          <div className="mt-3 grid sm:grid-cols-3 gap-3">
            {links.map(({ href, Icon, label, value, external }, i) => (
              <motion.a
                key={href}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                variants={fadeUp}
                custom={i}
                className="tile group rounded-3xl border border-espresso/20 hover:bg-cream p-5 flex items-center gap-4 transition-colors"
              >
                <Icon size={20} />
                <span className="min-w-0">
                  <span className="label opacity-60 block">{label}</span>
                  <span className="font-bold text-base break-words">{value}</span>
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  )
}
