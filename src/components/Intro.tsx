import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const phrase = 'Ideas into websites people enjoy using'

export default function Intro() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-35%'])

  return (
    <section ref={ref} aria-labelledby="intro-heading" className="relative overflow-hidden border-y border-white/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.h2
          id="intro-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        >
          I turn ideas into websites people enjoy using.
        </motion.h2>
      </div>

      <div aria-hidden="true" className="mt-16 select-none">
        {reduce ? (
          <p className="px-5 font-display text-5xl font-bold text-white/10 sm:px-8">{phrase}</p>
        ) : (
          <motion.div style={{ x }} className="flex w-max gap-12 whitespace-nowrap font-display text-6xl font-bold tracking-tighter text-white/10 sm:text-8xl lg:text-9xl">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i}>{phrase}</span>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
