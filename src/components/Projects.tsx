import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    if (selected) dialog.current?.showModal()
  }, [selected])

  return (
    <section id="work" aria-labelledby="work-heading" className="work-section px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 id="work-heading" className="font-display text-5xl font-bold tracking-tight sm:text-7xl">Selected work</h2>
          <p className="max-w-sm text-zinc-300">Service and product websites for businesses in property maintenance, landscaping, and ceramics.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onDetails={() => setSelected(project)} />
          ))}
        </div>
      </div>
      <dialog ref={dialog} onClose={() => setSelected(null)} aria-labelledby="project-title" className="project-dialog">
        <div className="p-6 sm:p-10">
          <form method="dialog" className="flex justify-end">
            <button autoFocus type="submit" aria-label="Close project details" className="rounded-full border border-white/20 p-2 hover:bg-white/10"><X size={20} /></button>
          </form>
          {selected && (
            <div>
              <p className="text-sm text-accent">{selected.category}</p>
              <h3 id="project-title" className="mb-5 mt-2 break-words font-display text-3xl font-bold sm:text-5xl">{selected.title}</h3>
              <p className="leading-relaxed text-zinc-300">{selected.description}</p>
              <h4 className="mb-2 mt-6 font-semibold">Project focus</h4>
              <ul className="list-disc space-y-2 pl-5 text-zinc-300">{selected.focus.map((item) => <li key={item}>{item}</li>)}</ul>
              <a href={selected.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-accent px-5 py-3 font-semibold text-black">Visit live site <span className="sr-only">(opens in a new tab)</span></a>
            </div>
          )}
        </div>
      </dialog>
    </section>
  )
}
