// More React Bits adaptations: TiltedCard, ClickSpark, RotatingText
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'

const springCfg = { damping: 30, stiffness: 120, mass: 1.6 }

/* TiltedCard — a photo that tilts toward the pointer, with a floating caption */
export function TiltedCard({ src, alt, caption, className = '', rotateAmplitude = 10, scaleOnHover = 1.04, position = 'center' }) {
  const ref = useRef(null)
  const rotateX = useSpring(useMotionValue(0), springCfg)
  const rotateY = useSpring(useMotionValue(0), springCfg)
  const scale = useSpring(1, springCfg)
  const capX = useMotionValue(0)
  const capY = useMotionValue(0)
  const capOpacity = useSpring(0)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const ox = e.clientX - r.left - r.width / 2
    const oy = e.clientY - r.top - r.height / 2
    rotateX.set((oy / (r.height / 2)) * -rotateAmplitude)
    rotateY.set((ox / (r.width / 2)) * rotateAmplitude)
    capX.set(e.clientX - r.left)
    capY.set(e.clientY - r.top)
  }
  const onEnter = () => {
    scale.set(scaleOnHover)
    capOpacity.set(1)
  }
  const onLeave = () => {
    scale.set(1)
    rotateX.set(0)
    rotateY.set(0)
    capOpacity.set(0)
  }

  return (
    <figure ref={ref} className={`tilted-card ${className}`} onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <motion.div className="tc-inner" style={{ rotateX, rotateY, scale }}>
        <img src={src} alt={alt} loading="lazy" style={{ objectPosition: position }} />
      </motion.div>
      {caption && (
        <motion.figcaption className="tc-caption" style={{ x: capX, y: capY, opacity: capOpacity }} aria-hidden="true">
          {caption}
        </motion.figcaption>
      )}
    </figure>
  )
}

/* ClickSpark — little sand-gold sparks wherever you click */
export function ClickSpark({ children, color = '#E8CBA1', count = 9, radius = 26, size = 11, duration = 450 }) {
  const canvasRef = useRef(null)
  const sparks = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      sparks.current = sparks.current.filter((s) => {
        const p = (t - s.start) / duration
        if (p >= 1) return false
        const eased = p * (2 - p)
        const dist = eased * radius
        const len = size * (1 - eased)
        const x1 = s.x + dist * Math.cos(s.angle)
        const y1 = s.y + dist * Math.sin(s.angle)
        const x2 = s.x + (dist + len) * Math.cos(s.angle)
        const y2 = s.y + (dist + len) * Math.sin(s.angle)
        ctx.strokeStyle = color
        ctx.lineWidth = 2.5
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
        return true
      })
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    const onClick = (e) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const now = performance.now()
      for (let i = 0; i < count; i++) {
        sparks.current.push({ x: e.clientX, y: e.clientY, angle: (2 * Math.PI * i) / count, start: now })
      }
    }
    window.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', onClick)
    }
  }, [color, count, radius, size, duration])

  return (
    <>
      <canvas ref={canvasRef} className="click-spark" aria-hidden="true" />
      {children}
    </>
  )
}

/* RotatingText — cycles through words with a staggered character flip */
export function RotatingText({ texts, interval = 2400, className = '' }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((n) => (n + 1) % texts.length), interval)
    return () => clearInterval(id)
  }, [texts.length, interval])
  const word = texts[i]
  return (
    <span className={`rotating-text ${className}`} aria-live="polite">
      <span className="sr-only">{word}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="rt-word" aria-hidden="true">
          {[...word].map((ch, ci) => (
            <motion.span
              key={ci}
              className="rt-char"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-110%', opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 380, delay: ci * 0.025 }}
            >
              {ch === ' ' ? ' ' : ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
