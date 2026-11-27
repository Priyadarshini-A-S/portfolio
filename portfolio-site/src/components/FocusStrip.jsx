import { FOCUS_AREAS } from '../data'

export default function FocusStrip({ tone = 'bg-butter text-espresso' }) {
  const items = [...FOCUS_AREAS, ...FOCUS_AREAS]
  return (
    <div className="px-2.5 md:px-4 py-1.5 md:py-2">
      <div className={`panel overflow-hidden py-5 md:py-7 ${tone}`} aria-label="Focus areas">
        <div className="marquee-track">
          {items.map((item, i) => (
            <span key={i} aria-hidden={i >= FOCUS_AREAS.length} className="display flex items-center gap-6 pr-6 text-xl md:text-3xl lowercase whitespace-nowrap">
              {item}
              <span className="text-mocha text-lg md:text-2xl">✺</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
