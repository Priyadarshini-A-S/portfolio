import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useInView, animate } from 'framer-motion'

/* Soft morphing blob used as a decorative background */
export function Blob({ className = '', color = 'bg-butter', delay = 0 }) {
  return (
    <div
      aria-hidden="true"
      className={`blob pointer-events-none absolute ${color} ${className}`}
      style={{ animationDelay: `${delay}s, ${delay}s` }}
    />
  )
}

/* 3D tilt that follows the cursor; returns props to spread on a motion element */
export function useTilt(max = 7) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  return {
    style: { rotateX, rotateY, transformPerspective: 900 },
    onMouseMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect()
      x.set((e.clientX - r.left) / r.width)
      y.set((e.clientY - r.top) / r.height)
    },
    onMouseLeave: () => { x.set(0.5); y.set(0.5) },
  }
}

/* Element that drifts slightly toward the cursor */
export function Magnetic({ children, strength = 0.3, className = '' }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 })
  const sy = useSpring(y, { stiffness: 220, damping: 15 })
  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}

/* Letters that hop when hovered */
export function BouncyText({ text, className = '' }) {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block cursor-default"
          whileHover={{ y: -18, rotate: i % 2 ? 6 : -6, color: '#FFBAD8' }}
          transition={{ type: 'spring', stiffness: 500, damping: 12 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

/* Counts up numeric stats like "8.61", "200+", "1300+" when scrolled into view */
export function CountUp({ value, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const match = String(value).match(/^([\d.]+)(.*)$/)
  const target = match ? parseFloat(match[1]) : null
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0
  const suffix = match ? match[2] : ''
  const [display, setDisplay] = useState(target === null ? value : (0).toFixed(decimals) + suffix)

  useEffect(() => {
    if (!inView || target === null) return
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals) + suffix),
    })
    return () => controls.stop()
  }, [inView, target, decimals, suffix])

  return <span ref={ref} className={className}>{display}</span>
}

/* Cursor-following ring (pointer devices only) */
export function CursorBlob() {
  const [enabled] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })

  useEffect(() => {
    if (!enabled) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHovering(Boolean(e.target.closest && e.target.closest('a, button')))
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] rounded-full bg-butter mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ width: hovering ? 56 : 16, height: hovering ? 56 : 16, opacity: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    />
  )
}

/* Photo sticker: drag it around, it snaps back */
export function Sticker({ src, alt, className = '', rotate = -4, hint = null }) {
  return (
    <div className={`relative ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        drag
        dragSnapToOrigin
        dragElastic={0.6}
        initial={{ rotate }}
        whileHover={{ rotate: rotate + 5, scale: 1.04 }}
        whileDrag={{ scale: 1.08, rotate: rotate - 6, cursor: 'grabbing' }}
        transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        className="relative z-10 w-full h-auto select-none cursor-grab drop-shadow-[0_18px_24px_rgba(36,25,16,0.35)]"
      />
      {hint && (
        <span className="label absolute z-20 -top-2 right-2 rotate-6 rounded-full bg-espresso text-butter px-3 py-1.5 text-[10px] pointer-events-none">
          {hint} ✺
        </span>
      )}
    </div>
  )
}
