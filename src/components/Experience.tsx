import { motion } from 'framer-motion'

const stats = [
  { value: '10+', label: 'Projects' },
  { value: '3', label: 'Featured Projects' },
  { value: 'Front-End', label: 'Main Focus' },
]

export default function Experience() {
  return (
    <section aria-label="Numbers" className="px-5 py-12 sm:px-8">
      <dl className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-ink p-8 sm:p-12"
          >
            <dd className="font-display text-5xl font-bold tracking-tighter sm:text-6xl">{s.value}</dd>
            <dt className="mt-2 text-zinc-400">{s.label}</dt>
          </motion.div>
        ))}
      </dl>
    </section>
  )
}
