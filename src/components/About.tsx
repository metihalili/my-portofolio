import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <motion.h2 {...fade} id="about-heading" className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:col-span-5">
          About
        </motion.h2>
        <div className="space-y-6 text-lg leading-relaxed text-zinc-400 lg:col-span-7">
          <motion.p {...fade} className="text-xl text-zinc-200 sm:text-2xl">
            Muhamedali is a freelance front-end developer focused on building modern, responsive and visually polished websites.
          </motion.p>
          <motion.p {...fade} transition={{ ...fade.transition, delay: 0.1 }}>
            He enjoys turning ideas into functional interfaces and pays attention to the details that make a site feel right: responsiveness, animation, performance and overall user experience.
          </motion.p>
          <motion.p {...fade} transition={{ ...fade.transition, delay: 0.2 }} className="inline-flex items-center gap-2 text-sm text-zinc-500">
            <MapPin size={16} aria-hidden="true" /> Based in North Macedonia
          </motion.p>
        </div>
      </div>
    </section>
  )
}
