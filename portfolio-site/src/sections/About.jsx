import { motion } from 'framer-motion'
import { SectionWrapper, SectionTitle, fadeUp, slideLeft, slideRight } from '../components/motion'
import { Brain, FlaskConical, Workflow, Code } from 'lucide-react'
import { EDUCATION } from '../data'
import { Blob, Sticker } from '../components/Interactive'

const highlights = [
  { icon: Brain, label: 'AI Engineering', desc: 'Deep learning, federated learning and LLM-based systems', bg: 'bg-butter' },
  { icon: FlaskConical, label: 'ML Research', desc: 'Speech AI and TTS for low-resource Indian languages', bg: 'bg-sage' },
  { icon: Workflow, label: 'Data Pipelines', desc: 'ETL, preprocessing and evaluation at real-world scale', bg: 'bg-blush' },
  { icon: Code, label: 'Full Stack', desc: 'Shipping models inside usable products', bg: 'bg-espresso text-cream' },
]

export default function About() {
  return (
    <SectionWrapper id="about" tone="cream">
      <SectionTitle eyebrow="01 — about" sub="A CSE undergraduate building AI that holds up outside the notebook.">about me</SectionTitle>
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-start">
        <motion.div variants={slideLeft} className="space-y-5">
          <p className="font-display font-semibold text-xl md:text-2xl leading-snug lowercase">
            clean data in, measurable results out. i care about the whole path from raw signal to a model someone can rely on.
          </p>
          <p className="text-espresso/75 leading-relaxed text-lg">
            I'm a Computer Science undergraduate at Sri Eshwar College of Engineering focused on AI Engineering. As a Machine Learning Research Intern at NIT Calicut, I built preprocessing pipelines for 200+ hours of speech data and benchmarked 5+ models for Indic Text-to-Speech. At NIELIT, I delivered an end-to-end sentiment analysis pipeline over 4,000+ news articles with 89% accuracy.
          </p>
          <p className="text-espresso/75 leading-relaxed text-lg">
            My current work spans federated learning for aircraft predictive maintenance (a paper that cleared screening at NICEDT-2027), LLMs and agentic automation, and the data engineering that makes all of it reliable. I'm looking for AI/ML engineering internships and research collaborations.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-3">
            {highlights.map(({ icon: Icon, label, desc, bg }) => (
              <div key={label} className={`tile rounded-3xl p-5 ${bg}`}>
                <Icon size={20} />
                <p className="font-display font-bold text-base mt-4 lowercase">{label}</p>
                <p className="text-sm mt-1 opacity-70 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={slideRight} className="relative flex justify-center pt-6">
          <Blob color="bg-sage" className="w-[88%] aspect-square top-4 left-[6%]" />
          <Blob color="bg-blush/70" className="w-36 h-36 -bottom-2 right-2" delay={-4} />
          <Sticker src="/photo2-sticker.png" alt="Priyadarshini A S" className="w-[92%] max-w-[440px]" rotate={3} />
          <div className="absolute z-20 -bottom-3 left-0 md:-left-4 rotate-[-5deg] rounded-full bg-butter px-5 py-3 shadow-lg">
            <p className="display text-sm lowercase">ai engineer in the making ✺</p>
          </div>
        </motion.div>
      </div>

      {/* Education */}
      <motion.div variants={fadeUp} className="mt-20">
        <p className="label opacity-60 mb-5">education</p>
        <div className="divide-y divide-espresso/15 border-y border-espresso/15">
          {EDUCATION.map(e => (
            <div key={e.degree} className="grid md:grid-cols-[150px_1fr_auto] gap-1 md:gap-6 py-5 md:items-center">
              <p className="label opacity-60">{e.years}</p>
              <div>
                <p className="font-display font-bold text-base md:text-lg lowercase">{e.degree}</p>
                <p className="text-base opacity-65">{e.school}</p>
              </div>
              <span className="chip bg-espresso text-butter justify-self-start mt-2 md:mt-0">{e.score}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
