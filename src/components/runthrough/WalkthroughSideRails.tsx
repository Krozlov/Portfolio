import { projects, type PortfolioProject } from '../../data'
import { stationFocus } from '../../scroll/cameraPath'

const STATION_HINTS: Record<string, string> = {
  cholerawatch: 'Water mesh ripples · orbit dots pulse with flood-risk telemetry',
  prostruct: 'Helix spins · job cubes travel the Redis queue rail',
  restcomm: 'Listing cards sway · marketplace listings cycle in the diorama',
  mandaphone: 'Flashcard stack shuffles · HSK stage flip animation',
  mochimates: 'Desktop buddies hop · presence-driven habitat loop',
}

function focusFor(index: number, progress: number) {
  return stationFocus(progress, index)
}

export function WalkthroughLeftRail({ progress, highlightIndex }: { progress: number; highlightIndex: number }) {
  return (
    <aside className="hidden lg:flex flex-col gap-3 pointer-events-auto h-full min-h-0 py-3 pl-4 pr-2 w-full max-w-[240px] font-mono text-[11px] walkthrough-left-rail relative" aria-label="Project stations">
      <p className="text-dim text-[10px] uppercase tracking-widest px-2">// stations</p>
      <ol className="flex flex-col gap-2 overflow-y-auto no-scrollbar flex-1">
        {projects.map((p, i) => {
          const f = focusFor(i, progress)
          const active = i === highlightIndex
          return (
            <li
              key={p.name}
              className="rounded-lg border px-3 py-2.5 transition-all duration-300"
              style={{
                borderColor: active ? `${p.accent}aa` : '#232838',
                background: active ? `${p.accent}12` : 'rgba(16,19,26,0.6)',
                opacity: 0.45 + f * 0.55,
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: p.accent, boxShadow: active ? `0 0 8px ${p.accent}` : undefined }}
                />
                <span className="text-bright font-semibold truncate" style={{ color: active ? p.accent : undefined }}>
                  {p.displayName}
                </span>
              </div>
              <p className="text-dim text-[10px] line-clamp-2 leading-snug">{p.tags.join(' · ')}</p>
              <FocusBar focus={f} accent={p.accent} />
            </li>
          )
        })}
      </ol>
      <LiveSceneLog progress={progress} />
    </aside>
  )
}

function FocusBar({ focus, accent }: { focus: number; accent: string }) {
  return (
    <div className="mt-2 h-0.5 rounded-full bg-border overflow-hidden">
      <div className="h-full transition-all duration-200" style={{ width: `${focus * 100}%`, backgroundColor: accent }} />
    </div>
  )
}

function LiveSceneLog({ progress }: { progress: number }) {
  const active = projects[Math.min(projects.length - 1, Math.floor(progress * projects.length))]
  return (
    <div className="rounded-md border border-border bg-panel/80 px-3 py-2 text-[10px] text-dim mt-auto">
      <span className="text-green">$</span> tail -f scene.log
      <p className="mt-1 text-violet/90 truncate">{STATION_HINTS[active.name] ?? '…'}</p>
    </div>
  )
}

export function WalkthroughRightRail({
  project,
  index,
  progress,
}: {
  project: PortfolioProject
  index: number
  progress: number
}) {
  const focus = stationFocus(progress, index)
  const hint = STATION_HINTS[project.name] ?? ''

  return (
    <aside
      className="hidden lg:flex flex-col pointer-events-auto h-full min-h-0 py-3 pl-2 pr-4 w-full max-w-[320px] walkthrough-right-rail"
      aria-label="Active project details"
    >
      <p className="font-mono text-dim text-[10px] uppercase tracking-widest px-1 mb-2">// active.readme</p>
      <article
        className="relative flex-1 rounded-[10px] border p-4 overflow-y-auto no-scrollbar backdrop-blur-md transition-[border-color,box-shadow] duration-300 walkthrough-scanlines"
        style={{
          borderColor: `${project.accent}99`,
          background: 'rgba(10,12,16,0.96)',
          boxShadow: `0 0 48px ${project.accent}33`,
        }}
      >
        <p className="font-mono text-[10px] text-dim mb-1">
          station {(index + 1).toString().padStart(2, '0')} / 05 · focus {(focus * 100).toFixed(0)}%
        </p>
        <h2 className="font-mono text-xl font-bold mb-2" style={{ color: project.accent }}>
          {project.displayName}
        </h2>
        <span
          className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded-full border mb-3 ${
            project.status === 'production' ? 'text-green border-green/30' : 'text-amber border-amber/30'
          }`}
        >
          {project.status}
        </span>
        <p className="text-sm text-text leading-relaxed mb-4">{project.desc}</p>
        <p className="font-mono text-[10px] text-dim mb-2">live diorama</p>
        <p className="text-xs text-violet/90 mb-4 leading-relaxed">{hint}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((t) => (
            <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded border border-border text-dim bg-elevated">
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 font-mono text-[12px]">
          {project.links.map((l) => (
            <a key={l.label} href={l.href} className="hover:underline" style={{ color: project.accent }}>
              {l.label} →
            </a>
          ))}
        </div>
      </article>
      <p className="font-mono text-[10px] text-dim mt-2 px-1">Scroll slowly through each ~20% band to read everything.</p>
    </aside>
  )
}
