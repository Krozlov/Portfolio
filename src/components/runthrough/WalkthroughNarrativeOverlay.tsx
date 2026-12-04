import TrafficLights from '../TrafficLights'
import { projects, type PortfolioProject } from '../../data'
import { stationFocus, stationReadability } from '../../scroll/cameraPath'

type Props = {
  progress: number
}

export default function WalkthroughNarrativeOverlay({ progress }: Props) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[4] flex items-center justify-center px-4 sm:px-6 pt-[132px] pb-14"
      aria-live="polite"
    >
      <div className="relative w-full max-w-[min(100%,400px)] h-[min(48vh,340px)] sm:h-[min(44vh,360px)]">
        {projects.map((project, index) => {
          const focus = stationFocus(progress, index)
          const visible = stationReadability(focus)
          if (visible < 0.02) return null

          return (
            <article
              key={project.name}
              className="walkthrough-station-card absolute inset-0 flex flex-col rounded-[10px] border border-border overflow-hidden shadow-2xl transition-[opacity,transform] duration-500 ease-out"
              style={{
                borderColor: `${project.accent}66`,
                background: 'rgba(10,12,16,0.94)',
                boxShadow: `0 12px 40px rgba(0,0,0,0.45), 0 0 0 1px ${project.accent}22`,
                opacity: visible,
                transform: `translateY(${(1 - visible) * 10}px) scale(${0.98 + visible * 0.02})`,
                pointerEvents: visible > 0.7 ? 'auto' : 'none',
              }}
            >
              <header className="shrink-0 h-9 px-3 flex items-center gap-2.5 border-b border-border bg-elevated/90">
                <TrafficLights />
                <p className="font-mono text-[10px] text-dim truncate flex-1">
                  <span className="text-violet/80">~/stations/</span>
                  {String(index + 1).padStart(2, '0')}_{project.name}.md
                </p>
                <span
                  className="shrink-0 text-[9px] font-mono px-1.5 py-0.5 rounded border border-border/80 text-dim"
                  style={{ borderColor: `${project.accent}44`, color: project.accent }}
                >
                  {Math.round(focus * 100)}%
                </span>
              </header>

              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-3.5 no-scrollbar pointer-events-auto">
                <p className="font-mono text-[10px] text-dim tracking-wide">
                  // station {(index + 1).toString().padStart(2, '0')} · {project.status}
                </p>
                <h2
                  className="font-mono text-xl sm:text-2xl font-bold mt-1.5 leading-tight"
                  style={{ color: project.accent }}
                >
                  {project.displayName}
                </h2>
                <p className="text-[13px] text-bright leading-snug mt-2.5 font-medium">{project.hook}</p>
                <p className="text-[12px] text-text/90 leading-relaxed mt-2">{project.desc}</p>
                <TagRow tags={project.tags} accent={project.accent} />
                <NarrativeFooter project={project} />
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function TagRow({ tags, accent }: { tags: string[]; accent: string }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-3 font-mono text-[9px]">
      {tags.map((t) => (
        <span
          key={t}
          className="px-1.5 py-0.5 rounded border bg-bg/60 text-dim"
          style={{ borderColor: `${accent}33` }}
        >
          {t}
        </span>
      ))}
    </div>
  )
}

function NarrativeFooter({ project }: { project: PortfolioProject }) {
  return (
    <footer className="mt-3 pt-2.5 border-t border-border/60 flex flex-wrap items-center gap-3 font-mono text-[10px]">
      <span
        className={`px-1.5 py-0.5 rounded-full border ${
          project.status === 'production'
            ? 'text-green border-green/30 bg-green/10'
            : 'text-amber border-amber/30 bg-amber/10'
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
  )
}
