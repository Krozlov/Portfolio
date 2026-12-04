import { useEffect, useState, type RefObject } from 'react'
import { lenisScroll } from './useLenisScroll'

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

type Options = {
  stickyTop?: number
  smooth?: number
}

export function useScrollTrackProgress(
  trackRef: RefObject<HTMLElement | null>,
  { stickyTop = 52, smooth = 0.14 }: Options = {},
) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    let eased = 0

    const update = () => {
      const el = trackRef.current
      if (!el) return

      const viewport = window.innerHeight - stickyTop
      const scrollable = el.offsetHeight - viewport
      if (scrollable <= 1) {
        eased = 0
        setProgress(0)
        return
      }

      const scrollY = lenisScroll.getY()
      const top = el.offsetTop
      const raw = clamp((scrollY - top) / scrollable, 0, 1)
      eased += (raw - eased) * smooth
      setProgress((p) => (Math.abs(p - eased) > 0.00005 ? eased : p))
    }

    const loop = () => {
      update()
      raf = requestAnimationFrame(loop)
    }

    update()
    raf = requestAnimationFrame(loop)
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', update)
    }
  }, [trackRef, stickyTop, smooth])

  return progress
}
