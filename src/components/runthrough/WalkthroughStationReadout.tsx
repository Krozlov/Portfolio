import { projects, type PortfolioProject } from '../../data'
import { stationFocus, stationIndexForProgress, stationReadability } from '../../scroll/cameraPath'

export default function WalkthroughStationReadout({ progress }: { progress: number }) {
  const index = stationIndexForProgress(progress)
  const project = projects[index]
  const focus = stationFocus(progress, index)
  const alpha = stationReadability(focus)
  if (alpha < 0.12) return null

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] flex justify-center px-4 pb-6 pt-16 bg-gradient-to-t from-[#0a0c10ee] via-[#0a0c10bb] to-transparent"
      aria-live="polite"
    >
      <ReadoutCard project={project} index={index} visible={alpha} />
    </div>
  )
}

function ReadoutCard({
  project,
  index,
  visible,
}: {
  project: PortfolioProject
  index: number
  visible: number
}) {
  const show = Math.min(1, Math.max(0.15, visible))

  return (
    <article
      className="walkthrough-readout pointer-events-auto w-full max-w-lg font-mono text-left rounded-xl border shadow-lg transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        borderColor: `${project.accent}88`,
        background: 'rgba(8,10,14,0.96)',
        boxShadow: `0 12px 48px rgba(0,0,0,0.55), 0 0 0 1px ${project.accent}22, inset 0 0 40px ${project.accent}11`,
        opacity: show,
        transform: `translateY(${(1 - show) * 12}px)`,
      }}
    >
      <header className="station-screen-chrome rounded-t-xl">
        <span className="station-screen-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <p className="station-screen-path text-[12px]">
          stations/{String(index + 1).padStart(2, '0')}_{project.name}.md
        </p>
      </header>
      <div className="px-5 py-4">
        <p className="text-xs text-dim uppercase tracking-widest">// {project.status}</p>
        <h2 className="text-2xl font-bold mt-1" style={{ color: project.accent }}>
          {project.displayName}
        </h2>
        <p className="text-base text-bright mt-2 leading-snug font-medium">{project.hook}</p>
        <p className="text-sm text-text mt-2 leading-relaxed max-h-[10.5rem] overflow-y-auto no-scrollbar">
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded border text-dim"
              style={{ borderColor: `${project.accent}44` }}
            >
              {t}
            </span>
          ))}
        </div>
        <footer className="mt-4 pt-3 border-t border-border/60 flex flex-wrap gap-3 text-sm">
          <span
            className={`px-2 py-0.5 rounded-full border text-xs ${
              project.status === 'production'
                ? 'text-green border-green/35'
                : 'text-amber border-amber/35'
            }`}
          >
            {project.status}
          </span>
          {project.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="hover:underline"
              style={{ color: project.accent }}
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.label} →
            </a>
          ))}
        </footer>
      </div>
    </article>
  )
}
