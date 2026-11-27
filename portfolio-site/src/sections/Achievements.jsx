import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp } from '../components/motion'
import { ACHIEVEMENTS, PROJECTS } from '../data'
import { Trophy, Languages, FileText, ArrowUpRight } from 'lucide-react'
import { CertModal } from './Certifications'

const iconFor = { award: Trophy, language: Languages, research: FileText }

export default function Achievements() {
  const [selected, setSelected] = useState(null)

  return (
    <SectionWrapper id="achievements" tone="butter">
      <SectionTitle eyebrow="06 — recognition" sub="Hackathons, research and certified language skills.">achievements</SectionTitle>
      <div className="border-t border-espresso/20">
        {ACHIEVEMENTS.map((item, i) => {
          const Icon = iconFor[item.type] || Trophy
          const linkedProject = item.projectId ? PROJECTS.find(p => p.id === item.projectId) : null
          const clickable = Boolean(item.file)
          return (
            <motion.div
              key={item.id}
              variants={fadeUp}
              custom={i}
              onClick={() => clickable && setSelected(item)}
              whileHover={{ x: 8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={`group grid grid-cols-[auto_1fr_auto] gap-4 md:gap-8 items-center py-6 border-b border-espresso/20 ${clickable ? 'cursor-pointer' : ''}`}
            >
              <span className="label opacity-60 w-12">{item.year}</span>
              <div className="flex items-start gap-4">
                <span className="hidden sm:flex w-10 h-10 rounded-full bg-espresso text-butter items-center justify-center shrink-0 transition-transform duration-500 group-hover:rotate-[360deg] group-hover:bg-mocha">
                  <Icon size={17} />
                </span>
                <div>
                  <p className="font-display font-bold text-base md:text-xl lowercase leading-tight">{item.title}</p>
                  <p className="text-base opacity-70 mt-1">{item.subtitle}</p>
                  {linkedProject && (
                    <button
                      onClick={e => { e.stopPropagation(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                      className="mt-2 text-xs font-bold underline underline-offset-4 decoration-espresso/30 hover:decoration-espresso"
                    >
                      Project: {linkedProject.title}
                    </button>
                  )}
                  {item.scores && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {Object.entries(item.scores).map(([k, v]) => (
                        <span key={k} className="chip bg-espresso/10 text-[11px]">{k}: {v}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {clickable
                ? <span className="label flex items-center gap-1 opacity-60 group-hover:opacity-100">view <ArrowUpRight size={14} /></span>
                : <span />}
            </motion.div>
          )
        })}
      </div>
      {selected && (
        <CertModal title={selected.title} subtitle={selected.subtitle} file={selected.file} onClose={() => setSelected(null)}>
          {selected.scores && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
              {Object.entries(selected.scores).map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-butter p-3 text-center">
                  <p className="font-display font-bold text-sm">{v}</p>
                  <p className="text-[11px] opacity-60 mt-0.5">{k}</p>
                </div>
              ))}
            </div>
          )}
        </CertModal>
      )}
    </SectionWrapper>
  )
}
