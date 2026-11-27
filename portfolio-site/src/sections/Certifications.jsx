import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp } from '../components/motion'
import { CERTIFICATIONS } from '../data'
import { X, ArrowUpRight } from 'lucide-react'

export function CertModal({ title, subtitle, file, onClose, children }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-roast/75 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          onClick={e => e.stopPropagation()}
          className="bg-cream text-espresso rounded-[28px] p-5 md:p-6 max-w-2xl w-full relative max-h-[92vh] overflow-y-auto"
          role="dialog" aria-modal="true" aria-label={title}
        >
          <button onClick={onClose} className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-espresso text-cream flex items-center justify-center" aria-label="Close">
            <X size={16} />
          </button>
          {file && <img src={`/certificates/${file}`} alt={title} className="w-full rounded-2xl mb-5 object-contain max-h-[65vh] bg-white" />}
          <p className="font-display font-bold text-lg lowercase pr-10">{title}</p>
          <p className="text-sm opacity-65 mt-1">{subtitle}</p>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Certifications() {
  const [selected, setSelected] = useState(null)
  return (
    <SectionWrapper id="certifications" tone="cream">
      <SectionTitle eyebrow="05 — credentials" sub="Tap any certificate to view it.">certifications</SectionTitle>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {CERTIFICATIONS.map((cert, i) => (
          <motion.button
            type="button"
            key={cert.id}
            variants={fadeUp}
            custom={i}
            onClick={() => cert.file && setSelected(cert)}
            className="tile group text-left rounded-3xl border border-espresso/15 hover:bg-butter hover:border-transparent transition-colors p-5 flex items-center gap-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
              <img src={`/certificates/${cert.logo}`} alt="" className="w-10 h-10 object-contain" onError={e => { e.target.style.display = 'none' }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-base leading-snug">{cert.title}</p>
              <p className="text-sm opacity-60 mt-1">{cert.org}</p>
            </div>
            <ArrowUpRight size={18} className="shrink-0 opacity-40 group-hover:opacity-100 group-hover:rotate-45 transition-all" />
          </motion.button>
        ))}
      </div>
      {selected && <CertModal title={selected.title} subtitle={selected.org} file={selected.file} onClose={() => setSelected(null)} />}
    </SectionWrapper>
  )
}
