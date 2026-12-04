import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

type DioramaProps = {
  accent: string
  active: number
}

function WaterPulse({ accent, active }: DioramaProps) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!mesh.current || active < 0.12) return
    mesh.current.position.y = 0.08 + Math.sin(s.clock.elapsedTime * 1.4) * 0.03 * active
  })
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[-3.2, 0.08, 0]}>
      <planeGeometry args={[2.6, 2.6, 1, 1]} />
      <meshStandardMaterial color="#1a3048" emissive={accent} emissiveIntensity={0.25 + active * 0.85} metalness={0.35} roughness={0.45} transparent opacity={0.82} />
    </mesh>
  )
}

function OrbitDots({ accent, active }: DioramaProps) {
  const group = useRef<THREE.Group>(null)
  useFrame((s) => {
    if (!group.current) return
    group.current.rotation.y = s.clock.elapsedTime * (0.4 + active * 0.8)
  })
  return (
    <group ref={group} position={[-3.5, 1.8, -0.5]}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.cos(i * 1.6) * 0.9, Math.sin(i * 2.1) * 0.35, Math.sin(i * 1.6) * 0.9]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1 + active * 2} />
        </mesh>
      ))}
    </group>
  )
}

function Helix({ accent, active }: DioramaProps) {
  const group = useRef<THREE.Group>(null)
  const balls = useMemo(() => Array.from({ length: 12 }, (_, i) => i), [])
  useFrame((s) => {
    if (group.current) group.current.rotation.y = s.clock.elapsedTime * (0.25 + active * 0.5)
  })
  return (
    <group ref={group} position={[3.2, 1.4, 0]}>
      {balls.map((i) => {
        const a = i * 0.45
        return (
          <mesh key={i} position={[Math.cos(a) * 0.55, i * 0.11 - 0.9, Math.sin(a) * 0.55]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color={i % 3 === 0 ? accent : '#5fd39b'} emissive={accent} emissiveIntensity={0.5 + active} />
          </mesh>
        )
      })}
    </group>
  )
}

function WorkerQueue({ accent, active }: DioramaProps) {
  const cubes = useRef<THREE.Group>(null)
  useFrame((s, delta) => {
    if (!cubes.current) return
    cubes.current.children.forEach((child, i) => {
      child.position.x = -1.2 + ((s.clock.elapsedTime * (0.35 + active) + i * 0.4) % 2.4)
      child.position.y = 0.35 + Math.sin(s.clock.elapsedTime * 3 + i) * 0.05 * active
    })
    void delta
  })
  return (
    <group position={[3.5, 0, 0.8]}>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[2.6, 0.05, 0.4]} />
        <meshStandardMaterial color="#232838" emissive={accent} emissiveIntensity={0.3} />
      </mesh>
      <group ref={cubes}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[-1 + i * 0.5, 0.35, 0]}>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial color="#10131a" emissive={accent} emissiveIntensity={0.6 + active} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function ListingCards({ accent, active }: DioramaProps) {
  const group = useRef<THREE.Group>(null)
  useFrame((s) => {
    if (!group.current) return
    group.current.children.forEach((c, i) => {
      c.rotation.y = Math.sin(s.clock.elapsedTime + i) * 0.08 * active
      c.position.y = 0.9 + i * 0.45 + Math.sin(s.clock.elapsedTime * 1.5 + i) * 0.04 * active
    })
  })
  return (
    <group ref={group} position={[-3.3, 0, 0]}>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, 0.9 + i * 0.45, 0]}>
          <mesh>
            <boxGeometry args={[1.1, 0.55, 0.04]} />
            <meshStandardMaterial color="#161a23" emissive={accent} emissiveIntensity={0.2 + active * 0.6} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[0.9, 0.35]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.15 + active * 0.4} transparent opacity={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function FlashcardStack({ accent, active }: DioramaProps) {
  const stack = useRef<THREE.Group>(null)
  useFrame((s) => {
    if (!stack.current) return
    stack.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.8) * 0.06 * active
    stack.current.children.forEach((c, i) => {
      c.position.x = i * 0.03 + Math.sin(s.clock.elapsedTime + i) * 0.02 * active
    })
  })
  return (
    <group ref={stack} position={[3.4, 1.1, 0]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[i * 0.04, i * 0.02, i * 0.02]} rotation={[0, 0.1 * i, 0]}>
          <boxGeometry args={[0.75, 0.5, 0.02]} />
          <meshStandardMaterial color="#10131a" emissive={accent} emissiveIntensity={0.25 + active * (0.2 + i * 0.15)} />
        </mesh>
      ))}
    </group>
  )
}

function DesktopBuddies({ accent, active }: DioramaProps) {
  const a = useRef<THREE.Mesh>(null)
  const b = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    const t = s.clock.elapsedTime
    if (a.current) {
      a.current.position.x = -0.4 + Math.sin(t * (1.8 + active)) * 0.35 * active
      a.current.position.y = 0.55 + Math.abs(Math.sin(t * 2.2)) * 0.15 * active
    }
    if (b.current) {
      b.current.position.x = 0.45 + Math.cos(t * 1.5) * 0.3 * active
      b.current.position.y = 0.5 + Math.abs(Math.cos(t * 1.9)) * 0.12 * active
    }
  })
  return (
    <group position={[-3.2, 0, 0.5]}>
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[2.4, 0.05, 1.2]} />
        <meshStandardMaterial color="#232838" />
      </mesh>
      <mesh position={[0, 0.7, -0.35]}>
        <boxGeometry args={[2.2, 1.2, 0.04]} />
        <meshStandardMaterial color="#0a0c10" emissive="#6fb3f2" emissiveIntensity={0.15} transparent opacity={0.85} />
      </mesh>
      <mesh ref={a} position={[-0.4, 0.55, 0.15]}>
        <capsuleGeometry args={[0.14, 0.28, 8, 14]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8 + active} roughness={0.35} />
      </mesh>
      <mesh position={[-0.48, 0.62, 0.22]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#eef0f4" emissive="#fff" emissiveIntensity={active * 1.5} />
      </mesh>
      <mesh ref={b} position={[0.45, 0.5, 0.2]}>
        <capsuleGeometry args={[0.12, 0.24, 8, 14]} />
        <meshStandardMaterial color="#8b7cf6" emissive="#8b7cf6" emissiveIntensity={0.7 + active} roughness={0.35} />
      </mesh>
      <mesh position={[0.38, 0.58, 0.27]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#eef0f4" emissive="#fff" emissiveIntensity={active * 1.5} />
      </mesh>
    </group>
  )
}

function BackgroundServers({ active }: { active: number }) {
  return (
    <group position={[0, 0, -2]}>
      {[-5.2, 5.2].map((x, side) => (
        <group key={x} position={[x, 0, 0]}>
          {[0, 1, 2].map((row) => (
            <mesh key={row} position={[0, 0.5 + row * 0.55, 0]}>
              <boxGeometry args={[0.65, 0.38, 0.4]} />
              <meshStandardMaterial
                color="#141820"
                emissive={side === 0 ? '#6fb3f2' : '#8b7cf6'}
                emissiveIntensity={0.2 + active * 0.45}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

export function ProjectDiorama({ projectName, accent, active }: { projectName: string; accent: string; active: number }) {
  const props = { accent, active }
  if (active < 0.1) return null
  return (
    <group>
      {active > 0.2 && <BackgroundServers active={active} />}
      {projectName === 'cholerawatch' && (
        <>
          <mesh position={[-3.1, 0.04, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.2, 2.2]} />
            <meshStandardMaterial color="#14231a" roughness={0.9} />
          </mesh>
          <WaterPulse {...props} />
          <OrbitDots {...props} />
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[3.3, 0.25 + i * 0.35, 0.2]}>
              <boxGeometry args={[0.35, 0.2 + active * (0.15 + i * 0.08), 0.35]} />
              <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.4 + active} />
            </mesh>
          ))}
        </>
      )}
      {projectName === 'prostruct' && (
        <>
          <mesh position={[0, 0.35, 0.6]}>
            <boxGeometry args={[4.5, 0.06, 1.8]} />
            <meshStandardMaterial color="#232838" metalness={0.4} />
          </mesh>
          <Helix {...props} />
          <WorkerQueue {...props} />
          <mesh position={[-3.2, 0.7, 0.3]}>
            <cylinderGeometry args={[0.25, 0.25, 0.5, 16]} />
            <meshStandardMaterial color="#c42b2b" emissive="#c42b2b" emissiveIntensity={0.3 + active} />
          </mesh>
        </>
      )}
      {projectName === 'restcomm' && (
        <>
          <mesh position={[-3.1, 0.55, 0.35]}>
            <boxGeometry args={[1.4, 2.5, 0.08]} />
            <meshStandardMaterial color="#10131a" emissive={accent} emissiveIntensity={0.15 + active * 0.4} />
          </mesh>
          <ListingCards {...props} />
        </>
      )}
      {projectName === 'mandaphone' && (
        <>
          <mesh position={[3.3, 0.9, 0.15]}>
            <boxGeometry args={[1.2, 0.7, 0.04]} />
            <meshStandardMaterial color="#0a0c10" emissive={accent} emissiveIntensity={0.5 + active} />
          </mesh>
          <FlashcardStack {...props} />
        </>
      )}
      {projectName === 'mochimates' && <DesktopBuddies {...props} />}
    </group>
  )
}
