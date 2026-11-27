import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp } from '../components/motion'
import { PROJECTS } from '../data'
import { ExternalLink, X, ArrowUpRight } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { useTilt } from '../components/Interactive'

const tones = ['bg-butter text-espresso', 'bg-sage text-espresso', 'bg-blush text-espresso', 'bg-cream text-espresso']

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-roast/70 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={e => e.stopPropagation()}
          className="bg-cream text-espresso rounded-[28px] p-7 md:p-9 max-w-xl w-full relative max-h-[90vh] overflow-y-auto"
          role="dialog" aria-modal="true" aria-label={project.title}
        >
          <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-full bg-espresso text-cream flex items-center justify-center" aria-label="Close">
            <X size={16} />
          </button>
          <p className="label opacity-60 mb-3">{project.category} · {project.year}</p>
          <h3 className="font-display font-bold text-2xl lowercase leading-tight pr-10 mb-4">{project.title}</h3>
          <p className="text-espresso/75 leading-relaxed mb-6">{project.description}</p>
          <p className="label opacity-60 mb-3">tech stack</p>
          <div className="flex flex-wrap gap-1.5 mb-7">
            {project.tech.map(t => <span key={t} className="chip bg-butter">{t}</span>)}
          </div>
          <div className="flex flex-wrap gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-dark text-sm">
                <FiGithub size={15} /> GitHub
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                <ExternalLink size={15} /> Live demo
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function ProjectTile({ i, onClick, className, children }) {
  const tilt = useTilt(5)
  return (
    <motion.button type="button" variants={fadeUp} custom={i} onClick={onClick} {...tilt} className={className}>
      {children}
    </motion.button>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <SectionWrapper id="projects" tone="espresso">
      <SectionTitle eyebrow="04 — selected work" sub="AI and data systems first, followed by full-stack builds.">projects</SectionTitle>
      <div className="grid md:grid-cols-2 gap-3 md:gap-4">
        {PROJECTS.map((p, i) => (
          <ProjectTile
            key={p.id}
            i={i}
            onClick={() => setSelected(p)}
            className={`tile text-left rounded-[28px] p-6 md:p-8 flex flex-col gap-5 group ${tones[i % tones.length]} ${i === 0 ? 'md:col-span-2 md:min-h-[300px]' : 'min-h-[260px]'}`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="label opacity-60">{String(i + 1).padStart(2, '0')} · {p.category}</span>
              <span className="w-10 h-10 shrink-0 rounded-full bg-espresso text-butter flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <div className="mt-auto">
              <h3 className={`font-display font-bold lowercase leading-tight ${i === 0 ? 'text-2xl md:text-4xl max-w-3xl' : 'text-xl md:text-2xl'}`}>{p.title}</h3>
              <p className="mt-3 text-base opacity-75 leading-relaxed max-w-2xl">{p.short}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {p.tech.slice(0, i === 0 ? 8 : 5).map(t => (
                <span key={t} className="chip bg-espresso/10 text-[12px]">{t}</span>
              ))}
            </div>
          </ProjectTile>
        ))}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </SectionWrapper>
  )
}
