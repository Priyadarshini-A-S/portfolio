import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp } from '../components/motion'
import { SKILLS } from '../data'
import { useTilt } from '../components/Interactive'
import { SKILL_ICONS, FALLBACK_ICON } from '../components/skillIcons'
import { Code2, Globe, Database, Cloud, Brain, Wrench, Sparkles, BarChart3 } from 'lucide-react'

const iconMap = { Code2, Globe, Database, Cloud, Brain, Wrench, Sparkles, BarChart3 }
const tileTones = ['bg-butter text-espresso', 'bg-sage text-espresso', 'bg-cream text-espresso', 'bg-blush text-espresso', 'bg-mocha text-cream', 'bg-roast text-cream border border-cream/10']

function SkillTile({ i, className, children }) {
  const tilt = useTilt(6)
  return (
    <motion.div variants={fadeUp} custom={i} {...tilt} className={`tile group rounded-[28px] p-6 md:p-7 ${className}`}>
      {children}
    </motion.div>
  )
}

export default function Skills() {
  return (
    <SectionWrapper id="skills" tone="espresso">
      <SectionTitle eyebrow="02 — toolkit" sub="From model training to data pipelines to deployment.">skills</SectionTitle>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {Object.entries(SKILLS).map(([category, data], i) => {
          const Icon = iconMap[data.icon] || Code2
          return (
            <SkillTile key={category} i={i} className={tileTones[i % tileTones.length]}>
              <div className="flex items-center justify-between mb-8">
                <Icon size={24} className="transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-125" />
                <span className="label opacity-50">0{i + 1}</span>
              </div>
              <h3 className="font-display font-bold text-lg lowercase mb-4">{category}</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {data.items.map(skill => {
                  const [SkillIcon, color] = SKILL_ICONS[skill] || FALLBACK_ICON
                  return (
                    <motion.div
                      key={skill}
                      whileHover={{ y: -5, scale: 1.06 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="group/skill flex flex-col items-center gap-1.5 text-center"
                      title={skill}
                    >
                      <span className="w-12 h-12 rounded-2xl bg-white/90 shadow-sm flex items-center justify-center transition-transform duration-300 group-hover/skill:rotate-[-8deg]">
                        <SkillIcon size={24} color={color} aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-semibold leading-tight">{skill}</span>
                    </motion.div>
                  )
                })}
              </div>
            </SkillTile>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
