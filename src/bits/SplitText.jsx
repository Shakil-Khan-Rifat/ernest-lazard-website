// Adapted from React Bits — SplitText (GSAP, per-character reveal)
import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.04,
  duration = 1.2,
  from = { yPercent: 110, opacity: 0, rotate: 4 },
  to = { yPercent: 0, opacity: 1, rotate: 0 },
  ease = 'expo.out',
  scroll = true,
  start = 'top 88%',
  splitBy = 'chars',
  id,
}) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = el.querySelectorAll('.st-unit')
    const ctx = gsap.context(() => {
      gsap.fromTo(targets, from, {
        ...to,
        duration,
        ease,
        delay,
        stagger,
        scrollTrigger: scroll ? { trigger: el, start, once: true } : undefined,
      })
    }, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, delay])

  const words = text.split(' ')
  return (
    <Tag ref={ref} id={id} className={`split-text ${className}`} aria-label={text}>
      {words.map((word, wi) => (
        <span className="st-word" key={wi} aria-hidden="true">
          {splitBy === 'words' ? (
            <span className="st-mask"><span className="st-unit">{word}</span></span>
          ) : (
            [...word].map((ch, ci) => (
              <span className="st-mask" key={ci}><span className="st-unit">{ch}</span></span>
            ))
          )}
          {wi < words.length - 1 && <span className="st-space">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}
