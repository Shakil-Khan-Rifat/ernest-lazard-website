// Adapted from React Bits — BlurText (motion)
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

export default function BlurText({ text, as = 'p', className = '', delay = 0, stagger = 0.08, animateBy = 'words', once = true, immediate = false }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once, margin: '0px 0px -10% 0px' })
  const inView = immediate || seen
  const parts = animateBy === 'words' ? text.split(' ') : [...text]
  const Tag = motion[as] || motion.p
  return (
    <Tag ref={ref} className={`blur-text ${className}`} aria-label={text}>
      {parts.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ display: 'inline-block', willChange: 'filter, transform, opacity' }}
          initial={{ filter: 'blur(14px)', opacity: 0, y: -18 }}
          animate={inView ? { filter: ['blur(14px)', 'blur(4px)', 'blur(0px)'], opacity: [0, 0.6, 1], y: [-18, 4, 0] } : {}}
          transition={{ duration: 1.1, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
        >
          {p === ' ' ? ' ' : p}
          {animateBy === 'words' && i < parts.length - 1 && ' '}
        </motion.span>
      ))}
    </Tag>
  )
}
