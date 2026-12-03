import { profile } from '../data/projects'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="font-display text-xl font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-zinc-400">{profile.role}</p>
        </div>
        <ul className="flex gap-6 text-sm text-zinc-400">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline pb-1 hover:text-white">
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="link-underline pb-1 hover:text-white">
              Email
            </a>
          </li>
        </ul>
        <p className="text-sm text-zinc-500">© 2026 {profile.name}</p>
      </div>
    </footer>
  )
}
