import { PERSONAL } from '../data'

export default function Footer() {
  return (
    <footer className="px-2.5 md:px-4 py-1.5 md:py-2">
      <div className="panel bg-espresso text-cream px-6 md:px-12 py-10 md:py-14 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="display text-butter lowercase text-6xl md:text-8xl">pas<span className="text-blush">.</span></p>
          <div className="text-sm text-cream/60 md:text-right space-y-1">
            <a href={`mailto:${PERSONAL.email}`} className="block text-cream hover:text-butter transition-colors">{PERSONAL.email}</a>
            <p>Designed &amp; built by {PERSONAL.name} · {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
