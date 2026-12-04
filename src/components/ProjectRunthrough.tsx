import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import { projects } from '../data'
import { useScrollTrackProgress } from '../hooks/useScrollTrackProgress'
import { stationFocus, stationIndexForProgress } from '../scroll/cameraPath'

const WalkthroughCanvas = lazy(() => import('./runthrough/WalkthroughCanvas'))

const SCROLL_PAGES = 9
const STICKY_TOP = 52

function StaticFallback() {
  return (
    <div className="max-w-[1040px] mx-auto px-7 pt-28 grid gap-4 md:grid-cols-2">
      {projects.map((p) => (
        <article key={p.name} className="bg-panel border border-border rounded-[10px] p-5" style={{ borderColor: `${p.accent}44` }}>
          <h3 className="font-mono text-blue text-[15px] font-semibold">{p.displayName}</h3>
          <p className="text-sm text-bright mt-1 font-medium">{p.hook}</p>
          <p className="text-sm text-text mt-2">{p.desc}</p>
        </article>
      ))}
    </div>
  )
}

export default function ProjectRunthrough() {
  const trackRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const [webglOk, setWebglOk] = useState(true)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') ?? canvas.getContext('experimental-webgl')
      if (!gl) setWebglOk(false)
    } catch {
      setWebglOk(false)
    }
  }, [])

  useEffect(() => {
    const node = stickyRef.current
    if (!node) return
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 })
    obs.observe(node)
    return () => obs.disconnect()
  }, [webglOk])

  const progress = useScrollTrackProgress(trackRef, { stickyTop: STICKY_TOP })
  const highlightIndex = useMemo(() => stationIndexForProgress(progress), [progress])
  const focus = stationFocus(progress, highlightIndex)

  return (
    <div
      ref={trackRef}
      id="runthrough"
      className="relative w-full border-t border-border bg-bg"
      style={{ height: webglOk ? `${SCROLL_PAGES * 100}vh` : 'auto' }}
      aria-label="3D project walkthrough"
    >
      <div
        ref={stickyRef}
        className={webglOk ? 'sticky z-[5] w-full overflow-hidden' : 'pb-16'}
        style={webglOk ? { top: STICKY_TOP, height: `calc(100vh - ${STICKY_TOP}px)` } : undefined}
      >
        {!webglOk ? (
          <>
            <div className="max-w-[1040px] mx-auto px-7 pt-8">
              <SectionHead index="02 · walkthrough" title="./walkthrough.scene" subtitle="WebGL unavailable — static project list." />
            </div>
            <StaticFallback />
          </>
        ) : (
          <div className="relative h-full w-full">
            <Suspense fallback={<div className="absolute inset-0 bg-bg animate-pulse" aria-hidden />}>
              <WalkthroughCanvas progress={progress} highlightIndex={highlightIndex} active={inView} />
            </Suspense>

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_72%,#0a0c10_92%)]" />

            <div className="pointer-events-none absolute top-3 left-0 right-0 z-[3] max-w-2xl mx-auto px-6 text-center">
              <SectionHead
                index="02 · walkthrough"
                title="./walkthrough.scene"
                subtitle="Scroll each station — copy tracks the lit monitor in the corridor (not a separate card)."
              />
            </div>

            <div className="pointer-events-none absolute top-[96px] left-1/2 -translate-x-1/2 z-[3] font-mono text-[11px] text-dim bg-panel/80 border border-border rounded-md px-3 py-2 backdrop-blur-sm whitespace-nowrap">
              <span className="text-green">$</span> stage {highlightIndex + 1}/5
              <span className="text-violet ml-2 tabular-nums">{Math.round(progress * 100)}%</span>
              <span className="text-dim ml-2">focus {(focus * 100).toFixed(0)}%</span>
            </div>

            <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-[3] flex gap-2">
              {projects.map((p, i) => (
                <span
                  key={p.name}
                  className="h-1 rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: i === highlightIndex ? 36 : 10,
                    backgroundColor: i === highlightIndex ? p.accent : '#232838',
                    opacity: i === highlightIndex ? 1 : 0.45,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
