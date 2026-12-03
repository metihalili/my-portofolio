import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Mail } from 'lucide-react'
import { profile } from '../data/projects'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <h2 id="contact-heading" className="font-display text-4xl font-bold tracking-tighter sm:text-7xl">
          Have a project in mind?
        </h2>
        <p className="mt-6 text-xl text-zinc-400 sm:text-2xl">Let's build something modern.</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:bg-accent"
          >
            Let's Talk
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-4 text-sm font-semibold transition hover:border-white/40 hover:bg-white/5"
          >
            <Github size={16} aria-hidden="true" /> GitHub
          </a>
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="link-underline mt-10 inline-flex items-center gap-2 break-all pb-1 text-lg text-zinc-300 hover:text-white"
        >
          <Mail size={18} aria-hidden="true" /> {profile.email}
        </a>
      </motion.div>
    </section>
  )
}
