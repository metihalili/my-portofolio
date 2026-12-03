import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

type Mode = 'default' | 'link' | 'view'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<Mode>('default')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    document.body.classList.add('has-cursor')

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null
      if (t?.closest('[data-cursor="view"]')) setMode('view')
      else if (t?.closest('a, button')) setMode('link')
      else setMode('default')
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('mouseover', over)
      document.body.classList.remove('has-cursor')
    }
  }, [x, y])

  if (!enabled) return null

  const size = mode === 'view' ? 84 : mode === 'link' ? 48 : 14

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[70] flex items-center justify-center rounded-full border border-white/70 mix-blend-normal"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          backgroundColor: mode === 'view' ? 'rgba(139,156,255,0.95)' : mode === 'link' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0)',
        }}
        transition={{ duration: 0.25 }}
      >
        {mode === 'view' && <span className="text-xs font-semibold tracking-wide text-black">VIEW</span>}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[70] h-1 w-1 rounded-full bg-white"
        style={{ x, y, translateX: '-50%', translateY: '-50%', opacity: mode === 'view' ? 0 : 1 }}
      />
    </>
  )
}
