import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Mail, CheckCircle2 } from 'lucide-react'
import { FiLinkedin, FiGithub } from 'react-icons/fi'
import { PERSONAL } from '../data'

const FACTS = [
  ['Looking for', 'AI / ML engineering internships & research roles'],
  ['Education', 'B.E. CSE, Sri Eshwar College of Engineering · CGPA 8.61 · graduating 2028'],
  ['Experience', 'ML Research Intern @ NIT Calicut · Data Analytics & AI Intern @ NIELIT · AI Intern, Summer School @ IIT Jammu'],
  ['Languages', 'English (C1) · Tamil & Malayalam (native) · German (A2)'],
]

const WINS = [
  'Built preprocessing pipelines for 200+ hours of speech data (Indic TTS)',
  '89% accuracy sentiment pipeline over 4,000+ news articles',
  'Federated learning paper cleared screening at NICEDT-2027',
  'Winner, Data Science Hackathon 2026 · Top 150, Solo AI Hackathon',
]

const CORE = ['Python', 'PyTorch', 'Scikit-learn', 'Federated Learning', 'NLP', 'Speech / TTS', 'LLMs & Agents', 'SQL', 'AWS']

export const openSummary = () => window.dispatchEvent(new Event('open-summary'))

export default function RecruiterSummary() {
  const [open, setOpen] = useState(false)
  const onClose = () => setOpen(false)
  useEffect(() => {
    const show = () => setOpen(true)
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('open-summary', show)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('open-summary', show); window.removeEventListener('keydown', esc) }
  }, [])
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-roast/75 backdrop-blur-sm flex items-center justify-center p-3 md:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -2, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={e => e.stopPropagation()}
            role="dialog" aria-modal="true" aria-label="30-second summary"
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[32px] bg-cream text-espresso"
          >
            <div className="bg-espresso text-cream px-6 md:px-9 pt-7 pb-6 rounded-t-[32px]">
              <button onClick={onClose} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-butter text-espresso flex items-center justify-center" aria-label="Close">
                <X size={18} />
              </button>
              <p className="label text-sage">hiring? the 30-second version</p>
              <p className="display text-butter lowercase text-3xl md:text-4xl mt-3">priyadarshini a s</p>
              <p className="mt-2 text-cream/75">Aspiring AI Engineer · ML Research Intern</p>
            </div>
            <div className="px-6 md:px-9 py-7 space-y-7">
              <dl className="grid gap-4">
                {FACTS.map(([k, v]) => (
                  <div key={k} className="grid sm:grid-cols-[130px_1fr] gap-1">
                    <dt className="label opacity-60 pt-0.5">{k}</dt>
                    <dd className="font-medium leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <p className="label opacity-60 mb-3">highlights</p>
                <ul className="space-y-2">
                  {WINS.map(w => (
                    <li key={w} className="flex gap-2.5 leading-snug"><CheckCircle2 size={18} className="text-mocha shrink-0 mt-0.5" />{w}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label opacity-60 mb-3">core stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {CORE.map(c => <span key={c} className="chip bg-butter text-sm">{c}</span>)}
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a href="/resume.pdf" download className="btn-dark"><Download size={16} /> Download resume</a>
                <a href={`mailto:${PERSONAL.email}`} className="btn-outline"><Mail size={16} /> Email</a>
                <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label="LinkedIn"><FiLinkedin size={16} /></a>
                <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label="GitHub"><FiGithub size={16} /></a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
