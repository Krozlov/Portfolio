import { useEffect } from 'react'
import Lenis from 'lenis'

/** Shared Lenis instance so scroll-linked 3D reads the same scroll position. */
export const lenisScroll = {
  instance: null as Lenis | null,
  getY: () =>
    lenisScroll.instance?.scroll ??
    window.scrollY ??
    document.documentElement.scrollTop ??
    0,
}

type Options = {
  smooth?: boolean
}

export function useLenisScroll({ smooth = true }: Options = {}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: smooth ? 1.22 : 0.01,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: smooth,
      touchMultiplier: 1.35,
      autoRaf: false,
    })

    lenisScroll.instance = lenis

    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisScroll.instance = null
    }
  }, [smooth])
}
