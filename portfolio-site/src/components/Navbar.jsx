import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, PERSONAL } from '../data'
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react'
import { openSummary } from './RecruiterSummary'

export default function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV_LINKS.map(l => document.querySelector(l.href))
      const cur = sections.findLast(s => s && s.getBoundingClientRect().top <= 140)
      setActive(cur ? '#' + cur.id : '')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-3 left-3 right-3 md:left-5 md:right-5 z-50"
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-3 rounded-full bg-espresso/90 backdrop-blur-md text-cream pl-5 pr-2 py-2 shadow-lg shadow-black/15">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="display text-xl lowercase text-butter"
          aria-label="Back to top"
        >
          pas<span className="text-blush">.</span>
        </button>

        <ul className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.filter(l => l.href !== '#contact').map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => go(href)}
                className={`px-3 py-1.5 rounded-full text-[13px] font-semibold lowercase transition-colors ${
                  active === href ? 'bg-butter text-espresso' : 'text-cream/70 hover:text-butter'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={openSummary} className="inline-flex items-center gap-1.5 rounded-full border border-butter/40 text-butter px-3.5 py-2 text-[13px] font-bold hover:bg-butter hover:text-espresso transition-colors">
            <Sparkles size={14} /> <span className="hidden sm:inline">30-sec</span> summary
          </button>
          <a href={`mailto:${PERSONAL.email}`} className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-butter text-espresso px-4 py-2 text-[13px] font-bold hover:bg-sage transition-colors">
            let's talk <ArrowUpRight size={14} />
          </a>
          <button className="lg:hidden w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-butter" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden mt-2 rounded-3xl bg-espresso text-cream p-3 shadow-xl"
          >
            <ul className="grid grid-cols-2 gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => go(href)}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold lowercase ${
                      active === href ? 'bg-butter text-espresso' : 'text-cream/80'
                    }`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
