import type { Project } from '../data/projects'
import ProjectPreview from './ProjectPreview'

interface Props {
  project: Project
  index: number
  onDetails: () => void
}

export default function ProjectCard({ project, index, onDetails }: Props) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121317] transition-colors hover:border-accent/60">
      <div className="aspect-[4/3] overflow-hidden">
        <div className="h-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none">
          <ProjectPreview domain={project.title} variant={index} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 lg:p-6">
        <p className="text-sm text-zinc-400">{project.category}</p>
        <h3 className="break-words font-display text-2xl font-bold tracking-tight lg:text-3xl">{project.title}</h3>
        <ul className="mb-2 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((technology) => (
            <li key={technology} className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-zinc-300">{technology}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-sm font-semibold">
          <button type="button" aria-haspopup="dialog" aria-label={`Project details for ${project.title}`} onClick={onDetails} className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">Project details</button>
          <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} (opens in a new tab)`} className="link-underline text-accent">Live site</a>
        </div>
      </div>
    </article>
  )
}
