import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { profile } from '../data/projects'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 90, damping: 20, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 90, damping: 20, mass: 0.6 })

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set(e.clientX - r.left - 300)
    y.set(e.clientY - r.top - 300)
  }

  const [firstName, lastName] = profile.name.split(' ')

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      className="hero-section relative flex min-h-[85svh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-[600px] w-[600px] rounded-full bg-accent/20 blur-[120px] md:block"
        style={{ x: sx, y: sy }}
      />
      <div aria-hidden="true" className="drift pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl [animation-delay:-6s]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for freelance work
        </motion.div>

        <h1 className="font-display text-[clamp(2.9rem,10.5vw,9rem)] font-bold leading-[0.95] tracking-tighter">
          {[firstName, lastName].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={i === 1 ? "block text-accent" : "block"}
                initial={{ y: reduce ? 0 : '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.12 }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
          className="mt-8 font-display text-xl text-zinc-200 sm:text-2xl"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
          className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          I build responsive websites that help businesses present their services and products clearly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-accent"
          >
            View My Work

          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold transition hover:border-white/40 hover:bg-white/5"
          >
            Let's Talk

          </a>
          <p className="ml-1 text-sm text-zinc-400">
            <span className="font-display text-2xl font-bold text-white">10+</span> Projects
          </p>
        </motion.div>
      </div>
    </section>
  )
}
