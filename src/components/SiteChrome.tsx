import { useEffect, useState } from 'react'

const LEFT_GLYPHS = ['//', '/*', '*/', '01', '10', 'fn', '=>', '{}', '[]']
const RIGHT_GLYPHS = [';;', '::', '&&', '||', 'git', 'vim', 'npm', 'tsx', 'md']

function useTick(ms = 2200) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setN((v) => v + 1), ms)
    return () => clearInterval(id)
  }, [ms])
  return n
}

/**
 * Pure viewport-edge garnish — fixed overlay, does not change layout width of <main>.
 */
export default function SiteChrome() {
  const tick = useTick()

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] hidden lg:block" aria-hidden>
      <div className="chrome-edge chrome-edge-left absolute left-0 top-[52px] bottom-0 w-[88px] pl-2 pt-8 pb-8 font-mono text-[8px] leading-relaxed text-dim/30 select-none">
        <p className="text-violet/25 mb-4 tracking-widest">╔══╗</p>
        {LEFT_GLYPHS.map((g, i) => (
          <p
            key={g}
            className="truncate transition-opacity duration-500"
            style={{ opacity: (tick + i) % 5 === 0 ? 0.75 : 0.25 }}
          >
            {g}
          </p>
        ))}
        <p className="mt-auto pt-8 text-green/30">
          $<span className="chrome-cursor" />
        </p>
        <p className="text-violet/20 mt-2">╚══╝</p>
      </div>

      <div className="chrome-edge chrome-edge-right absolute right-0 top-[52px] bottom-0 w-[88px] pr-2 pt-8 pb-8 font-mono text-[8px] leading-relaxed text-dim/30 text-right select-none flex flex-col items-end">
        <p className="text-violet/25 mb-4 tracking-widest">╔══╗</p>
        {RIGHT_GLYPHS.map((g, i) => (
          <p
            key={g}
            className="transition-opacity duration-500"
            style={{ opacity: (tick + i) % 4 === 0 ? 0.7 : 0.22 }}
          >
            {g}
          </p>
        ))}
        <div className="mt-auto pt-6 flex flex-wrap justify-end gap-[3px] max-w-[56px] opacity-40">
          {[2, 4, 3, 5, 2, 6, 3].map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-[1px] bg-violet/40"
              style={{ height: h * 4, opacity: (tick + i) % 3 === 0 ? 1 : 0.35 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
