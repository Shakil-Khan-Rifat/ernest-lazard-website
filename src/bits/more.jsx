// React Bits adaptations for this build: Squares, Embers (particles), DecryptedText, TrueFocus,
// GlareHover, Stack, StarBorder, plus a 30-second dead-hang timer.
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useTransform } from 'motion/react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Squares — a slow-drifting grid; the cell under the pointer lights up */
export function Squares({ className = '', speed = 0.35, size = 54, borderColor = 'rgba(243, 237, 228, 0.07)', hoverFill = 'rgba(200, 16, 46, 0.22)' }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    let w = 0
    let h = 0
    const off = { x: 0, y: 0 }
    let hover = null
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      const mx = e.clientX - r.left
      const my = e.clientY - r.top
      if (mx < 0 || my < 0 || mx > w || my > h) return (hover = null)
      hover = {
        x: Math.floor((mx + (off.x % size)) / size),
        y: Math.floor((my + (off.y % size)) / size),
      }
    }
    window.addEventListener('pointermove', onMove)
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const sx = off.x % size
      const sy = off.y % size
      for (let x = -sx, i = 0; x < w + size; x += size, i++) {
        for (let y = -sy, j = 0; y < h + size; y += size, j++) {
          if (hover && hover.x === i && hover.y === j) {
            ctx.fillStyle = hoverFill
            ctx.fillRect(x, y, size, size)
          }
          ctx.strokeStyle = borderColor
          ctx.strokeRect(x + 0.5, y + 0.5, size, size)
        }
      }
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) / 1.6)
      g.addColorStop(0, 'rgba(10, 8, 7, 0)')
      g.addColorStop(1, 'rgba(10, 8, 7, 1)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      off.x += speed
      off.y += speed
      if (!reduced()) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [speed, size, borderColor, hoverFill])
  return <canvas ref={ref} className={`squares ${className}`} aria-hidden="true" />
}

/* Embers — sparks rising from the ashes */
export function Embers({ className = '', count = 70 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    let w = 0
    let h = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: Math.random() * 1.8 + 0.4,
      vy: Math.random() * 0.6 + 0.25,
      sway: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.7 ? 'rgba(242, 169, 59,' : 'rgba(232, 48, 58,',
      life: Math.random() * 0.6 + 0.4,
    })
    const parts = Array.from({ length: count }, () => spawn(true))
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.y -= p.vy
        p.x += Math.sin(t * 0.0012 + p.sway) * 0.35
        const a = Math.max(0, Math.min(1, p.y / h)) * p.life
        ctx.beginPath()
        ctx.fillStyle = `${p.hue}${a})`
        ctx.shadowBlur = 8
        ctx.shadowColor = `${p.hue}${a})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
        if (p.y < -10) Object.assign(p, spawn(false))
      }
      if (!reduced()) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [count])
  return <canvas ref={ref} className={`embers ${className}`} aria-hidden="true" />
}

/* DecryptedText — scrambles, then resolves into the real text when seen */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&+✚'
export function DecryptedText({ text, className = '', speed = 40, as: Tag = 'span' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (!inView || reduced()) return
    let frame = 0
    const total = text.length * 2.2
    const id = setInterval(() => {
      frame++
      const revealed = Math.floor((frame / total) * text.length)
      setOut(
        [...text]
          .map((ch, i) => (i < revealed || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (revealed >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [inView, text, speed])
  return (
    <Tag ref={ref} className={`decrypted ${className}`} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  )
}

/* TrueFocus — one word at a time comes into focus inside animated corner brackets */
export function TrueFocus({ words, interval = 1600, className = '' }) {
  const [active, setActive] = useState(0)
  const wordRefs = useRef([])
  const wrapRef = useRef(null)
  const [box, setBox] = useState({ x: 0, y: 0, width: 0, height: 0 })
  useEffect(() => {
    if (reduced()) return
    const id = setInterval(() => setActive((a) => (a + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])
  useEffect(() => {
    const measure = () => {
      const el = wordRefs.current[active]
      const wrap = wrapRef.current
      if (!el || !wrap) return
      const a = el.getBoundingClientRect()
      const b = wrap.getBoundingClientRect()
      setBox({ x: a.left - b.left, y: a.top - b.top, width: a.width, height: a.height })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])
  return (
    <div ref={wrapRef} className={`true-focus ${className}`} aria-label={words.join(', ')}>
      {words.map((w, i) => (
        <span
          key={w}
          ref={(el) => (wordRefs.current[i] = el)}
          className="tf-word"
          aria-hidden="true"
          style={{ filter: i === active ? 'blur(0px)' : 'blur(4px)', opacity: i === active ? 1 : 0.45 }}
        >
          {w}
        </span>
      ))}
      <motion.span
        className="tf-frame"
        aria-hidden="true"
        animate={{ x: box.x - 10, y: box.y - 6, width: box.width + 20, height: box.height + 12 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      >
        <i className="tl" />
        <i className="tr" />
        <i className="bl" />
        <i className="br" />
      </motion.span>
    </div>
  )
}

/* GlareHover — a sheen of light sweeps across on hover */
export function GlareHover({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag className={`glare-hover ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/* Stack — drag the top card away to send it to the back */
function StackCard({ children, onSend, depth, total }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-120, 120], [18, -18])
  const rotateY = useTransform(x, [-120, 120], [-18, 18])
  const top = depth === 0
  return (
    <motion.div
      className="stack-card"
      style={{ x, y, rotateX, rotateY, zIndex: total - depth }}
      animate={{
        rotateZ: depth === 0 ? 0 : (depth % 2 ? 1 : -1) * (depth * 3.5),
        scale: 1 - depth * 0.05,
        translateY: depth * 16,
        opacity: depth > 2 ? 0 : 1,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      drag={top}
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.6}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 110 || Math.abs(info.offset.y) > 110) onSend()
        x.set(0)
        y.set(0)
      }}
      aria-hidden={!top}
    >
      {children}
    </motion.div>
  )
}

export function Stack({ items, render, label = 'card', nextLabel = 'Next', className = '' }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i))
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  return (
    <div className={`stack ${className}`}>
      <div className="stack-cards">
        {order.map((idx, depth) => (
          <StackCard key={idx} depth={depth} total={order.length} onSend={next}>
            {render(items[idx])}
          </StackCard>
        ))}
      </div>
      <div className="stack-controls">
        <span className="stack-hint" aria-hidden="true">Drag the card, or</span>
        <button type="button" className="stack-next" onClick={next}>
          {nextLabel} <span aria-hidden="true">→</span>
        </button>
        <span className="sr-only" aria-live="polite">
          Showing {label} {order[0] + 1} of {items.length}: {items[order[0]].title}
        </span>
      </div>
    </div>
  )
}

/* StarBorder — a light that travels around a pill's edge */
export function StarBorder({ as: Tag = 'a', className = '', color = '#F2A93B', speed = '5s', children, ...rest }) {
  return (
    <Tag className={`star-border ${className}`} {...rest}>
      <span className="sb-bottom" style={{ background: `radial-gradient(circle, ${color}, transparent 12%)`, animationDuration: speed }} />
      <span className="sb-top" style={{ background: `radial-gradient(circle, ${color}, transparent 12%)`, animationDuration: speed }} />
      <span className="sb-inner">{children}</span>
    </Tag>
  )
}

/* HangTimer — Ernest's 30-second dead hang challenge */
const GOAL = 30
export function HangTimer() {
  const [running, setRunning] = useState(false)
  const [secs, setSecs] = useState(0)
  const [best, setBest] = useState(0)
  const startRef = useRef(0)

  useEffect(() => {
    if (!running) return
    startRef.current = performance.now() - secs * 1000
    let raf
    const tick = () => {
      const s = (performance.now() - startRef.current) / 1000
      setSecs(s)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const toggle = () => {
    if (running) {
      setRunning(false)
      setBest((b) => Math.max(b, secs))
      return
    }
    setSecs(0)
    setRunning(true)
  }

  const pct = Math.min(secs / GOAL, 1)
  const R = 92
  const C = 2 * Math.PI * R
  const done = secs >= GOAL
  const shown = Math.floor(secs)
  let msg = 'Start at 10–15 seconds if you’re new. Keep it pain-free.'
  if (running && !done) msg = shown < 10 ? 'Shoulders relaxed. Breathe.' : shown < 20 ? 'Grip strong. Stay long.' : 'Almost there. Finish it.'
  if (done) msg = 'Thirty seconds. That’s discipline. 💪🏾'
  if (!running && best > 0 && !done) msg = `${best.toFixed(1)}s. Come back tomorrow and beat it.`

  return (
    <div className="hang">
      <div className={`hang-dial ${done ? 'is-done' : ''}`}>
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r={R} className="hang-track" />
          <circle
            cx="110"
            cy="110"
            r={R}
            className="hang-fill"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct)}
          />
        </svg>
        <div className="hang-readout" aria-live="off">
          <span className="hang-num">{shown}</span>
          <span className="hang-of">/ {GOAL} sec</span>
        </div>
      </div>
      <div className="hang-controls">
        <button type="button" className="btn btn-red" onClick={toggle} aria-pressed={running}>
          {running ? 'Let go' : secs > 0 ? 'Hang again' : 'Start the hang'}
        </button>
        <p className="hang-msg" aria-live="polite">{msg}</p>
      </div>
    </div>
  )
}
