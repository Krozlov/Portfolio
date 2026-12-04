import { projects, type PortfolioProject } from '../../data'
import { stationFocus, stationReadability } from '../../scroll/cameraPath'

type Props = {
  progress: number
  highlightIndex: number
}

function CardBody({ project, index, visible }: { project: PortfolioProject; index: number; visible: number }) {
  return (
    <article
      className="font-sans rounded-xl border p-5 shadow-2xl backdrop-blur-md transition-opacity duration-300 max-h-[min(42vh,380px)] overflow-y-auto no-scrollbar"
      style={{
        borderColor: `${project.accent}bb`,
        background: 'rgba(8,10,14,0.94)',
        boxShadow: `0 24px 80px -12px ${project.accent}44`,
        opacity: visible,
      }}
    >
      <header className="font-mono mb-3">
        <p className="text-[11px] text-dim">
          station {(index + 1).toString().padStart(2, '0')} / {projects.length.toString().padStart(2, '0')}
        </p>
        <h2 className="text-2xl font-bold mt-1" style={{ color: project.accent }}>
          {project.displayName}
        </h2>
        <span
          className={`inline-block mt-2 text-[11px] px-2.5 py-0.5 rounded-full border ${
            project.status === 'production' ? 'text-green border-green/35 bg-green/10' : 'text-amber border-amber/35 bg-amber/10'
          }`}
        >
          {project.status}
        </span>
      </header>
      <p className="text-[15px] text-text leading-relaxed mb-4">{project.desc}</p>
      <TagList tags={project.tags} />
      <footer className="font-mono text-[13px] flex flex-wrap gap-4 mt-4 pt-3 border-t border-border/80">
        {project.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="hover:underline transition-colors"
            style={{ color: project.accent }}
          >
            {l.label} →
          </a>
        ))}
      </footer>
    </article>
  )
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 font-mono text-[11px]">
      {tags.map((t) => (
        <span key={t} className="px-2 py-1 rounded-md border border-border bg-elevated text-dim">
          {t}
        </span>
      ))}
    </div>
  )
}


export default function WalkthroughReadableCard({ progress, highlightIndex }: Props) {
  const project = projects[highlightIndex]
  const focus = stationFocus(progress, highlightIndex)
  const visible = stationReadability(focus)

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-6 z-[4] flex justify-center px-4 xl:px-[148px]">
      <div className="pointer-events-auto w-full max-w-[540px]">
        <CardBody project={project} index={highlightIndex} visible={Math.max(0.15, visible)} />
      </div>
    </div>
  )
}
