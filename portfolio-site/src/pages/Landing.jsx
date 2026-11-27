import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowRight, ArrowDown, Sparkles } from 'lucide-react'
import { STATS } from '../data'
import { Blob, BouncyText, CountUp, Magnetic, Sticker } from '../components/Interactive'
import { openSummary } from '../components/RecruiterSummary'

const rise = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }

function useIstTime() {
  const fmt = () => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Landing({ onExplore }) {
  const time = useIstTime()
  return (
    <div className="min-h-screen bg-mocha p-2.5 md:p-4 flex flex-col gap-2.5 md:gap-4">
      {/* Main hero panel */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="panel grain relative bg-espresso text-cream px-5 pt-6 pb-8 md:px-12 md:pt-8 md:pb-12 flex flex-col justify-between min-h-[78vh] overflow-hidden"
      >
        <Blob color="bg-mocha/35" className="w-[520px] h-[520px] -top-48 -right-40 blur-3xl" />
        <Blob color="bg-blush/10" className="w-[380px] h-[380px] -bottom-40 left-1/3 blur-3xl" delay={-8} />
        <motion.div variants={rise} className="relative z-10 flex flex-wrap items-center justify-between gap-3 label text-cream/60">
          <span className="display text-xl md:text-2xl normal-case tracking-normal text-butter">pas<span className="text-blush">.</span></span>
          <span>Coimbatore, IN · {time}</span>
          <span className="hidden sm:inline">B.E. CSE · 2024 – 2028</span>
        </motion.div>

        <div className="relative z-10 mt-10 md:mt-0">
          <motion.div
            variants={rise}
            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-44 h-44 lg:w-56 lg:h-56"
            aria-hidden="true"
          >
            <motion.svg
              viewBox="0 0 200 200"
              className="w-full h-full text-sage"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
            >
              <defs>
                <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text className="label" style={{ fontSize: 13.5, letterSpacing: '0.18em' }} fill="currentColor">
                <textPath href="#badge-circle">open to ai/ml internships ✺ open to research ✺ </textPath>
              </text>
            </motion.svg>
            <span className="absolute inset-0 m-auto w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-blush text-espresso flex items-center justify-center display text-lg lg:text-xl">ai</span>
          </motion.div>
          <motion.p variants={rise} className="label text-sage mb-4 md:mb-6">Aspiring AI Engineer · ML Research Intern</motion.p>
          <motion.h1 variants={rise} className="display text-butter lowercase text-[15vw] md:text-[11.5vw] xl:text-[10rem] leading-[0.85]">
            <BouncyText text="priya" /><BouncyText text="darshini" />
          </motion.h1>
        </div>

        <div className="relative z-10 mt-10 grid md:grid-cols-[1.4fr_1fr] gap-8 items-end">
          <motion.p variants={rise} className="font-display font-semibold text-lg md:text-2xl leading-snug lowercase text-cream max-w-2xl">
            engineering intelligent systems that ship: federated learning for predictive maintenance, speech pipelines for low-resource indian languages, and llm-powered automation.
          </motion.p>
          <motion.div variants={rise} className="flex flex-wrap gap-3 md:justify-end">
            <Magnetic>
              <button onClick={onExplore} className="btn-primary btn-lg">
                explore portfolio <ArrowRight size={19} />
              </button>
            </Magnetic>
            <Magnetic>
              <a href="/resume.pdf" download className="btn-outline btn-lg text-butter">
                <Download size={18} /> resume
              </a>
            </Magnetic>
            <button onClick={openSummary} className="w-full md:w-auto label flex items-center gap-2 text-sage hover:text-butter transition-colors md:justify-end pt-1">
              <Sparkles size={14} /> hiring? 30-second summary
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Bento row */}
      <div className="grid md:grid-cols-[0.9fr_1.3fr_1fr] gap-2.5 md:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="panel relative min-h-[360px] bg-blush overflow-hidden flex flex-col justify-end"
        >
          <Blob color="bg-butter" className="w-72 h-72 top-6 left-1/2 -translate-x-1/2" />
          <Blob color="bg-sage/70" className="w-40 h-40 bottom-10 -right-10" delay={-5} />
          <Sticker src="/photo1-sticker.png" alt="Priyadarshini A S" className="relative z-10 w-[74%] max-w-[280px] mx-auto mt-6" rotate={-3} />
          <div className="relative z-20 px-4 pb-4 -mt-10">
            <div className="inline-block rounded-2xl bg-espresso text-cream px-4 py-3 rotate-[-2deg] shadow-lg">
              <p className="display text-butter text-base lowercase">priyadarshini a s</p>
              <p className="label text-cream/60 mt-1 text-[10px]">Sri Eshwar College of Engineering</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="panel grain relative overflow-hidden bg-butter text-espresso p-6 md:p-8"
        >
          <Blob color="bg-cream/80" className="w-64 h-64 -bottom-24 -right-16" />
          <p className="label opacity-60 relative z-10">by the numbers</p>
          <dl className="relative z-10 mt-6 grid grid-cols-2 gap-x-6 gap-y-7">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="display text-4xl md:text-5xl"><CountUp value={value} /></dd>
                <p className="mt-2 text-sm font-semibold opacity-70 leading-snug">{label}</p>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="panel grain relative overflow-hidden bg-sage text-espresso p-6 md:p-8 flex flex-col justify-between gap-8"
        >
          <Blob color="bg-butter/60" className="w-56 h-56 -top-20 -right-20" delay={-3} />
          <div className="relative z-10">
            <p className="label opacity-60">currently</p>
            <ul className="mt-5 space-y-3 text-base font-semibold leading-snug">
              <li>ML research on Indic text-to-speech, NIT Calicut</li>
              <li>Federated learning paper, cleared NICEDT-2027 screening</li>
              <li>Open to AI/ML engineering internships</li>
            </ul>
          </div>
          <button onClick={onExplore} className="relative z-10 self-start flex items-center gap-2 label text-espresso hover:opacity-70 transition-opacity">
            scroll the work <ArrowDown size={14} />
          </button>
        </motion.div>
      </div>
    </div>
  )
}
