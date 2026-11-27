import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp } from '../components/motion'
import { useState } from 'react'
import { EXPERIENCE } from '../data'
import { CertModal } from './Certifications'
import { FileCheck2 } from 'lucide-react'

const typeTone = { Research: 'bg-sage', Internship: 'bg-butter', Academic: 'bg-blush' }

export default function Experience() {
  const [proof, setProof] = useState(null)
  return (
    <SectionWrapper id="experience" tone="cream">
      <SectionTitle eyebrow="03 — experience" sub="Research and industry work in applied AI.">experience</SectionTitle>
      <div className="border-t border-espresso/15">
        {EXPERIENCE.map((exp, i) => (
          <motion.article key={exp.id} variants={fadeUp} custom={i} whileHover={{ x: 8 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }} className="grid lg:grid-cols-[220px_1fr] gap-4 lg:gap-10 py-10 border-b border-espresso/15">
            <div className="flex lg:flex-col gap-3 lg:gap-4 items-start flex-wrap">
              <p className="label opacity-60">{exp.duration}</p>
              <span className={`chip ${typeTone[exp.type] || 'bg-butter'}`}>{exp.type}</span>
              {exp.certificate && (
                <button
                  onClick={() => setProof(exp)}
                  className="group inline-flex items-center gap-2 rounded-full bg-espresso text-butter pl-3 pr-4 py-2 text-sm font-bold hover:bg-mocha hover:text-cream transition-colors"
                >
                  <FileCheck2 size={15} className="group-hover:rotate-[-10deg] transition-transform" /> view certificate
                </button>
              )}
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl md:text-3xl lowercase leading-tight">{exp.role}</h3>
              <p className="mt-2 font-semibold text-mocha">{exp.company}</p>
              <p className="mt-4 text-espresso/75 leading-relaxed text-lg max-w-3xl">{exp.description}</p>
              <ul className="mt-5 grid md:grid-cols-2 gap-x-8 gap-y-2.5 max-w-3xl">
                {exp.highlights.map(h => (
                  <li key={h} className="flex gap-3 text-base leading-snug">
                    <span className="mt-1 text-mocha">✺</span>{h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {exp.skills.map(s => (
                  <span key={s} className="chip bg-espresso/8 border border-espresso/15">{s}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      {proof && <CertModal title={`${proof.role} — internship certificate`} subtitle={proof.company} file={proof.certificate} onClose={() => setProof(null)} />}
    </SectionWrapper>
  )
}
