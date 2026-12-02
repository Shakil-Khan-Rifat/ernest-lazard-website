// Small React Bits adaptations: ShinyText, CountUp, Magnet, SpotlightCard, CircularText, FadeContent, ScrollVelocity, ScrollReveal
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useScroll,
  useVelocity,
  useTransform,
  useAnimationFrame,
} from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ShinyText — a slow gold sheen sweeping across text */
export function ShinyText({ text, className = '', speed = 4 }) {
  return (
    <span className={`shiny-text ${className}`} style={{ animationDuration: `${speed}s` }}>
      {text}
    </span>
  )
}

/* CountUp — spring-driven number */
export function CountUp({ to, from = 0, decimals = 0, duration = 2.2, prefix = '', suffix = '', className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const mv = useMotionValue(from)
  const spring = useSpring(mv, { damping: 26, stiffness: 180 / duration })
  useEffect(() => {
    if (inView) mv.set(to)
  }, [inView, mv, to])
  useEffect(
    () =>
      spring.on('change', (v) => {
        if (ref.current)
          ref.current.textContent =
            prefix +
            Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
            suffix
      }),
    [spring, decimals, prefix, suffix],
  )
  return (
    <span ref={ref} className={className}>
      {prefix}
      {from.toFixed(decimals)}
      {suffix}
    </span>
  )
}

/* Magnet — element drifts toward the cursor */
export function Magnet({ children, strength = 4, padding = 80, className = '' }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e) => {
      const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      if (Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding) {
        setPos({ x: dx / strength, y: dy / strength })
      } else setPos({ x: 0, y: 0 })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [strength, padding])
  return (
    <div
      ref={ref}
      className={`magnet ${className}`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: pos.x === 0 && pos.y === 0 ? 'transform .6s cubic-bezier(.22,1,.36,1)' : 'transform .25s ease-out',
      }}
    >
      {children}
    </div>
  )
}

/* SpotlightCard — radial sand-gold light follows the pointer */
export function SpotlightCard({ children, className = '', color = 'rgba(232, 203, 161, 0.14)' }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={onMove} className={`spotlight-card ${className}`} style={{ '--spot': color }}>
      {children}
    </div>
  )
}

/* CircularText — rotating ring of text */
export function CircularText({ text, className = '', duration = 24, children }) {
  const letters = [...text]
  return (
    <div className={`circular-text ${className}`}>
      <motion.div
        className="ct-ring"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, ease: 'linear', duration }}
      >
        {letters.map((l, i) => (
          <span key={i} style={{ transform: `rotate(${(360 / letters.length) * i}deg)` }}>
            {l}
          </span>
        ))}
      </motion.div>
      <div className="ct-center">{children}</div>
    </div>
  )
}

/* FadeContent — blur/fade/rise into view */
export function FadeContent({ children, delay = 0, y = 40, blur = true, className = '', as = 'div' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const Tag = motion[as] || motion.div
  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, filter: blur ? 'blur(10px)' : 'blur(0px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

/* ScrollVelocity — marquee whose speed and direction respond to scroll */
function wrap(min, max, v) {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}
export function ScrollVelocity({ items, baseVelocity = 40, className = '', separator = '◆' }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false })
  const copyRef = useRef(null)
  const [copyWidth, setCopyWidth] = useState(0)
  useLayoutEffect(() => {
    const measure = () => copyRef.current && setCopyWidth(copyRef.current.offsetWidth)
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  const x = useTransform(baseX, (v) => (copyWidth ? `${wrap(-copyWidth, 0, v)}px` : '0px'))
  const dir = useRef(-1)
  useAnimationFrame((t, delta) => {
    let moveBy = dir.current * baseVelocity * (delta / 1000)
    const vf = velocityFactor.get()
    if (vf < 0) dir.current = 1
    else if (vf > 0) dir.current = -1
    moveBy += dir.current * moveBy * vf
    baseX.set(baseX.get() + moveBy)
  })
  const copy = (key, r) => (
    <span className="sv-copy" key={key} ref={r}>
      {items.map((it, i) => (
        <span className="sv-item" key={i}>
          {it}
          <span className="sv-sep">{separator}</span>
        </span>
      ))}
    </span>
  )
  return (
    <div className={`scroll-velocity ${className}`}>
      <motion.div className="sv-track" style={{ x }}>
        {copy(0, copyRef)}
        {copy(1)}
        {copy(2)}
      </motion.div>
    </div>
  )
}

/* ScrollReveal — words brighten and un-blur as you scroll through */
export function ScrollReveal({ text, className = '', as: Tag = 'h2' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.sr-word'),
        { opacity: 0.12, filter: 'blur(6px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 45%', scrub: true },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [text])
  return (
    <Tag ref={ref} className={`scroll-reveal ${className}`}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="sr-word">
          {w}{' '}
        </span>
      ))}
    </Tag>
  )
}
