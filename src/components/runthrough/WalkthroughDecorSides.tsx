import { useEffect, useState } from 'react'
import { projects } from '../../data'

const LEFT_SNIPPETS = [
  'import { forecast } from "@/ml/pipeline"',
  'await redis.brpop("tasks", 0)',
  'export const habitat = createGodotScene()',
  'prisma.listing.findMany({ take: 12 })',
  'shap.TreeExplainer(model)',
]

const RIGHT_SNIPPETS = [
  '// corridor.render()',
  'scroll.bind(camera)',
  'mesh.castShadow = true',
  'requestAnimationFrame(loop)',
  'git log --oneline -5',
]

function useTick(ms = 120) {
  const [t, setT] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setT((n) => n + 1), ms)
    return () => clearInterval(id)
  }, [ms])
  return t
}

function DecorColumn({
  side,
  progress,
  highlightIndex,
}: {
  side: 'left' | 'right'
  progress: number
  highlightIndex: number
}) {
  const tick = useTick(140)
  const snippets = side === 'left' ? LEFT_SNIPPETS : RIGHT_SNIPPETS
  const accent = projects[highlightIndex]?.accent ?? '#8b7cf6'

  return (
    <div
      className={`hidden xl:flex flex-col justify-between h-full w-[130px] shrink-0 pointer-events-none select-none font-mono text-[10px] text-dim/70 py-6 px-3 walkthrough-decor-${side}`}
      aria-hidden
    >
      <div className="space-y-2 opacity-60">
        <p className="text-[9px] uppercase tracking-[0.2em] text-dim/50">{side === 'left' ? 'stderr' : 'stdout'}</p>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-[3px] rounded-full bg-border/80"
            style={{
              width: `${35 + ((tick + i * 7) % 55)}%`,
              opacity: 0.25 + ((tick + i) % 4) * 0.12,
            }}
          />
        ))}
      </div>

      <SnippetColumn snippets={snippets} tick={tick} accent={accent} />

      <MotionHex accent={accent} tick={tick} progress={progress} side={side} />

      <StationDotList highlightIndex={highlightIndex} />
    </div>
  )
}

function StationDotList({ highlightIndex }: { highlightIndex: number }) {
  return (
    <div className="space-y-1.5 opacity-50">
      {projects.map((p, i) => (
        <div
          key={p.name}
          className="flex items-center gap-1.5 transition-opacity duration-500"
          style={{ opacity: i === highlightIndex ? 1 : 0.35 }}
        >
          <span className="w-1 h-1 rounded-full" style={{ backgroundColor: p.accent }} />
          <span className="truncate text-[9px]">{p.displayName}</span>
        </div>
      ))}
    </div>
  )
}

function SnippetColumn({ snippets, tick, accent }: { snippets: string[]; tick: number; accent: string }) {
  return (
    <div className="flex-1 flex flex-col justify-center gap-2 py-4 overflow-hidden opacity-55">
      {snippets.map((line, i) => (
        <p
          key={line}
          className="leading-tight truncate"
          style={{
            color: i === tick % snippets.length ? accent : undefined,
            transform: `translateX(${i === tick % snippets.length ? 4 : 0}px)`,
            transition: 'transform 0.2s, color 0.2s',
          }}
        >
          {line}
        </p>
      ))}
    </div>
  )
}

function MotionHex({
  accent,
  tick,
  progress,
  side,
}: {
  accent: string
  tick: number
  progress: number
  side: 'left' | 'right'
}) {
  return (
    <div
      className="relative h-24 border border-border/40 rounded-md overflow-hidden opacity-40"
      style={{ background: `linear-gradient(${side === 'left' ? 135 : 225}deg, transparent 40%, ${accent}18 100%)` }}
    >
      <MotionGrid accent={accent} tick={tick} />
      <p className="absolute bottom-1 right-2 text-[8px] tabular-nums text-violet/60">{(progress * 100).toFixed(0)}%</p>
    </div>
  )
}

function MotionGrid({ accent, tick }: { accent: string; tick: number }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 4 }).map((__, col) => {
          const on = (tick + row + col) % 5 === 0
          return (
            <rect
              key={`${row}-${col}`}
              x={8 + col * 22}
              y={8 + row * 14}
              width={18}
              height={10}
              rx={2}
              fill={on ? accent : '#232838'}
              opacity={on ? 0.55 : 0.25}
            />
          )
        }),
      )}
    </svg>
  )
}

export function WalkthroughDecorSides({
  progress,
  highlightIndex,
}: {
  progress: number
  highlightIndex: number
}) {
  return (
    <div className="absolute inset-0 z-[2] hidden xl:flex justify-between pointer-events-none">
      <DecorColumn side="left" progress={progress} highlightIndex={highlightIndex} />
      <DecorColumn side="right" progress={progress} highlightIndex={highlightIndex} />
    </div>
  )
}
