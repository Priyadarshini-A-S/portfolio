import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp } from '../components/motion'
import { PROFILES } from '../data'
import { Code2, Terminal, Zap, ArrowUpRight } from 'lucide-react'
import { FiLinkedin, FiGithub } from 'react-icons/fi'

const iconMap = { Linkedin: FiLinkedin, Github: FiGithub, Code2, Terminal, Zap }

export default function Profiles() {
  return (
    <SectionWrapper id="profiles" tone="espresso">
      <SectionTitle eyebrow="08 — online" sub="1300+ problems solved across LeetCode and SkillRack.">profiles</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {PROFILES.map((p, i) => {
          const Icon = iconMap[p.icon] || Code2
          return (
            <motion.a
              key={p.label}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              custom={i}
              className="tile group rounded-[28px] bg-roast border border-cream/10 hover:bg-butter hover:text-espresso transition-colors p-5 md:p-6 flex flex-col gap-8 min-h-[170px]"
            >
              <div className="flex items-center justify-between">
                <Icon size={26} className="transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12" />
                <ArrowUpRight size={18} className="opacity-50 group-hover:opacity-100 group-hover:rotate-45 transition-all" />
              </div>
              <div className="mt-auto">
                <p className="font-display font-bold text-base lowercase">{p.label}</p>
                <p className="text-sm opacity-60 mt-1">{p.stat}</p>
              </div>
            </motion.a>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
