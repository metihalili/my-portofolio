interface Props {
  domain: string
  variant: number
}

/* Abstract browser mock-up. Swap for a real screenshot by replacing this component with an <img>. */
export default function ProjectPreview({ domain, variant }: Props) {
  const palettes = [
    ['from-sky-500/30', 'to-indigo-500/10'],
    ['from-emerald-500/30', 'to-lime-500/10'],
    ['from-amber-500/30', 'to-rose-500/10'],
  ]
  const [from, to] = palettes[variant % palettes.length]

  return (
    <div aria-hidden="true" className="h-full w-full bg-[#0a0a0d] p-3 sm:p-5">
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-surface">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 text-[11px] text-zinc-400">{domain}</span>
        </div>
        <div className={`relative flex-1 bg-gradient-to-br ${from} ${to} p-4 sm:p-6`}>
          {variant === 0 && (
            <div className="grid h-full grid-cols-5 gap-4">
              <div className="col-span-3 flex flex-col justify-center gap-3">
                <div className="h-3 w-1/3 rounded bg-white/30" />
                <div className="h-6 w-5/6 rounded bg-white/70" />
                <div className="h-6 w-2/3 rounded bg-white/70" />
                <div className="mt-2 h-7 w-24 rounded-full bg-white/80" />
              </div>
              <div className="col-span-2 grid grid-cols-2 gap-2">
                {[0, 1, 2, 3].map((i) => <div key={i} className="rounded-lg bg-white/15" />)}
              </div>
            </div>
          )}
          {variant === 1 && (
            <div className="flex h-full flex-col gap-3">
              <div className="h-1/2 rounded-lg bg-white/20" />
              <div className="grid flex-1 grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => <div key={i} className="rounded-lg bg-white/10" />)}
              </div>
            </div>
          )}
          {variant >= 2 && (
            <div className="grid h-full grid-cols-4 grid-rows-2 gap-3">
              <div className="col-span-2 row-span-2 rounded-lg bg-white/20" />
              {[0, 1, 2, 3].map((i) => <div key={i} className="rounded-lg bg-white/10" />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
