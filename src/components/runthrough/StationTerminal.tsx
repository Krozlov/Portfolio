import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type CSSProperties } from 'react'
import * as THREE from 'three'
import type { PortfolioProject } from '../../data'
import { stationReadability } from '../../scroll/cameraPath'

const SCREEN_W = 2.35
const SCREEN_H = 1.42
const HUD_W = 320
const HUD_H = Math.round((HUD_W * SCREEN_H) / SCREEN_W)
/** drei transform mode: inner matrix uses 400/distanceFactor — ~10 keeps HUD legible on the mesh */
const HUD_DISTANCE_FACTOR = 10

type Props = {
  project: PortfolioProject
  index: number
  focus: number
}

export default function StationTerminal({ project, index, focus }: Props) {
  const smoothFocus = useRef(0)
  const groupRef = useRef<THREE.Group>(null)
  const rimRef = useRef<THREE.MeshStandardMaterial>(null)
  const screenRef = useRef<THREE.MeshStandardMaterial>(null)
  const titleRef = useRef<THREE.MeshStandardMaterial>(null)

  useFrame((_, delta) => {
    smoothFocus.current = THREE.MathUtils.damp(smoothFocus.current, focus, 5.5, delta)
    const vis = stationReadability(smoothFocus.current)
    if (groupRef.current) {
      const s = 0.86 + vis * 0.12
      groupRef.current.scale.setScalar(s)
    }
    if (rimRef.current) {
      rimRef.current.emissiveIntensity = 0.06 + vis * 0.55
      rimRef.current.opacity = 0.35 + vis * 0.55
    }
    if (screenRef.current) {
      screenRef.current.emissiveIntensity = 0.05 + vis * 0.45
    }
    if (titleRef.current) {
      titleRef.current.emissiveIntensity = 0.15 + vis * 0.85
    }
  })

  const visible = stationReadability(focus)
  const showHud = visible > 0.28
  if (focus < 0.05) return null

  const panelStyle = {
    '--station-accent': project.accent,
    width: HUD_W,
    height: HUD_H,
    color: '#c7cbd6',
    borderColor: `${project.accent}55`,
    boxShadow: `inset 0 0 0 1px ${project.accent}28, inset 0 0 48px ${project.accent}18`,
    background: `linear-gradient(165deg, rgba(12, 15, 22, 0.98) 0%, rgba(6, 8, 12, 0.98) 55%, color-mix(in srgb, #06080c 88%, ${project.accent} 12%) 100%)`,
  } as CSSProperties

  return (
    <group ref={groupRef} position={[0, 1.22, 1.35]}>
      <mesh position={[0, -0.82, -0.08]}>
        <boxGeometry args={[2.35, 0.12, 1.1]} />
        <meshStandardMaterial color="#0d1018" metalness={0.5} roughness={0.75} />
      </mesh>
      <mesh position={[0, -0.28, -0.06]}>
        <boxGeometry args={[0.14, 0.52, 0.14]} />
        <meshStandardMaterial color="#141820" metalness={0.55} roughness={0.5} />
      </mesh>

      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[2.65, 1.68, 0.08]} />
        <meshStandardMaterial color="#07080c" metalness={0.7} roughness={0.35} />
      </mesh>

      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[2.52, 1.58, 0.05]} />
        <meshStandardMaterial
          ref={rimRef}
          color="#0a0c10"
          emissive={project.accent}
          emissiveIntensity={0.2}
          metalness={0.6}
          roughness={0.28}
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshStandardMaterial
          ref={screenRef}
          color="#06080c"
          emissive={project.accent}
          emissiveIntensity={0.08}
          metalness={0.2}
          roughness={0.85}
        />
      </mesh>

      <mesh position={[0, SCREEN_H * 0.32, 0.02]} visible={!showHud}>
        <boxGeometry args={[SCREEN_W * 0.88, 0.22, 0.02]} />
        <meshStandardMaterial
          ref={titleRef}
          color={project.accent}
          emissive={project.accent}
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh position={[0, -SCREEN_H * 0.28, 0.02]} visible={!showHud}>
        <boxGeometry args={[SCREEN_W * 0.7, 0.08, 0.015]} />
        <meshStandardMaterial color="#232838" emissive={project.accent} emissiveIntensity={0.12 + visible * 0.35} />
      </mesh>

      <pointLight
        color={project.accent}
        intensity={0.15 + visible * 0.9}
        distance={6}
        position={[0, 0.2, 0.4]}
      />

      {showHud && (
        <Html
          transform
          center
          distanceFactor={HUD_DISTANCE_FACTOR}
          zIndexRange={[120, 0]}
          position={[0, 0, 0.032]}
          pointerEvents={visible > 0.55 ? 'auto' : 'none'}
          wrapperClass="station-screen-hud-wrap"
          style={{
            opacity: Math.max(0.35, visible * 0.98),
          }}
        >
          <article className="station-screen-panel station-screen-hud font-mono text-left" style={panelStyle}>
            <header className="station-screen-chrome">
              <span className="station-screen-dots" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <p className="station-screen-path">
                stations/{String(index + 1).padStart(2, '0')}_{project.name}.md
              </p>
            </header>
            <div className="station-screen-body">
              <p className="text-[11px] text-dim">// {project.status}</p>
              <h2 className="text-xl font-bold mt-0.5 station-screen-title leading-tight">{project.displayName}</h2>
              <p className="text-sm text-bright mt-1.5 leading-snug">{project.hook}</p>
              <p className="text-xs text-text mt-1.5 leading-relaxed station-screen-desc">{project.desc}</p>
              <TagList tags={project.tags} accent={project.accent} />
              <footer className="mt-2 pt-2 border-t border-border/40 flex flex-wrap gap-2 items-center text-xs">
                <span
                  className={`px-1.5 py-0.5 rounded-full border ${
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
                    className="station-screen-link hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label} →
                  </a>
                ))}
              </footer>
            </div>
          </article>
        </Html>
      )}
    </group>
  )
}

function TagList({ tags, accent }: { tags: string[]; accent: string }) {
  return (
    <div className="flex flex-wrap gap-1 mt-2">
      {tags.map((t) => (
        <span
          key={t}
          className="text-[10px] px-1.5 py-0.5 rounded border text-dim bg-bg/40"
          style={{ borderColor: `${accent}40` }}
        >
          {t}
        </span>
      ))}
    </div>
  )
}
