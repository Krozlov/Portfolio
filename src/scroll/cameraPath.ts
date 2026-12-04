import * as THREE from 'three'
import { projects } from '../data'

const PATH_POINTS: THREE.Vector3[] = [
  new THREE.Vector3(0, 1.68, 14),
  new THREE.Vector3(0, 1.66, 8),
  new THREE.Vector3(0, 1.64, 0),
  new THREE.Vector3(0, 1.62, -12),
  new THREE.Vector3(0, 1.6, -24),
  new THREE.Vector3(0, 1.58, -36),
  new THREE.Vector3(0, 1.56, -48),
  new THREE.Vector3(0, 1.54, -56),
]

export const walkthroughCurve = new THREE.CatmullRomCurve3(PATH_POINTS, false, 'catmullrom', 0.22)

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

/**
 * 0–1 focus per station — wide plateau, soft shoulders for crossfade between stops.
 */
export function stationFocus(progress: number, index: number, count = projects.length) {
  const segment = 1 / count
  const center = segment * index + segment * 0.5
  const plateau = segment * 0.44
  const fade = segment * 0.26
  const dist = Math.abs(progress - center)
  if (dist <= plateau) return 1
  if (dist >= plateau + fade) return 0
  const u = 1 - (dist - plateau) / fade
  return u * u * u * (u * (u * 6 - 15) + 10)
}

export function stationIndexForProgress(progress: number) {
  let best = 0
  let bestFocus = -1
  for (let i = 0; i < projects.length; i++) {
    const f = stationFocus(progress, i)
    if (f > bestFocus) {
      bestFocus = f
      best = i
    }
  }
  return best
}

/** Screen legibility — tracks focus with a gentler toe/shoulder. */
export function stationReadability(focus: number) {
  return smoothstep(0.04, 0.88, focus)
}

export function getCameraPose(progress: number) {
  const t = THREE.MathUtils.clamp(progress, 0, 1)
  const idx = stationIndexForProgress(t)
  const focus = stationFocus(t, idx)
  const stationZ = projects[idx].stationZ
  const segment = 1 / projects.length
  const center = segment * idx + segment * 0.5
  const pull = Math.pow(focus, 1.35) * 0.14
  const snap = THREE.MathUtils.lerp(t, center, pull)
  const tangentAtSnap = walkthroughCurve.getTangentAt(snap).normalize()
  const position = walkthroughCurve.getPointAt(snap)
  const lock = smoothstep(0.25, 0.92, focus)
  const readPull = THREE.MathUtils.lerp(3.6, 2.65, smoothstep(0.55, 0.98, focus))
  position.addScaledVector(tangentAtSnap, -lock * readPull)
  const ahead = walkthroughCurve.getPointAt(Math.min(1, snap + 0.032))
  const screen = new THREE.Vector3(0, 1.26, stationZ + 1.35)
  const lookAt = screen.lerp(ahead, 1 - lock)
  const tangent = walkthroughCurve.getTangentAt(snap).normalize()
  const bank = Math.sin(t * Math.PI * 3.5) * 0.022 * (1 - lock * 0.75)
  const up = new THREE.Vector3(-tangent.z * bank, 1, tangent.x * bank).normalize()
  return { position, lookAt, up, focus }
}
