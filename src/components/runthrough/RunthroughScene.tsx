import { useFrame } from '@react-three/fiber'
import { Grid } from '@react-three/drei'
import * as THREE from 'three'
import { useRef } from 'react'
import { projects } from '../../data'
import { getCameraPose, stationFocus, stationIndexForProgress } from '../../scroll/cameraPath'
import FloatingDust from './FloatingDust'
import StationTerminal from './StationTerminal'
import { ProjectDiorama } from './ProjectDioramas'

type Props = {
  progress: number
  highlightIndex: number
}

function CameraRig({ progress }: { progress: number }) {
  const lookTarget = useRef(new THREE.Vector3())
  const smoothProgress = useRef(progress)

  useFrame((state, delta) => {
    smoothProgress.current = THREE.MathUtils.damp(smoothProgress.current, progress, 5.25, delta)
    const { position, lookAt, up } = getCameraPose(smoothProgress.current)
    const kPos = 1 - Math.exp(-7.5 * delta)
    const kLook = 1 - Math.exp(-9 * delta)
    const kUp = 1 - Math.exp(-6.5 * delta)
    state.camera.position.lerp(position, kPos)
    lookTarget.current.lerp(lookAt, kLook)
    state.camera.up.lerp(up, kUp)
    state.camera.lookAt(lookTarget.current)
  })

  return null
}

function CorridorFloor() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -28]}>
        <planeGeometry args={[16, 120]} />
        <meshStandardMaterial color="#0d1018" metalness={0.35} roughness={0.8} />
      </mesh>
      <Grid
        position={[0, 0.02, -28]}
        args={[14, 90]}
        cellSize={1.25}
        cellThickness={0.6}
        sectionSize={5}
        sectionThickness={1.2}
        fadeDistance={42}
        fadeStrength={1}
        cellColor="#232838"
        sectionColor="#4a3f7a"
        infiniteGrid={false}
      />
      {[-7.5, 7.5].map((x) => (
        <mesh key={x} position={[x, 2.4, -28]}>
          <boxGeometry args={[0.12, 4.8, 120]} />
          <meshStandardMaterial color="#141820" emissive="#232838" emissiveIntensity={0.15} />
        </mesh>
      ))}
    </group>
  )
}

function ProjectStage({ index, progress }: { index: number; progress: number }) {
  const project = projects[index]
  const focus = stationFocus(progress, index)
  const active = stationIndexForProgress(progress)
  const isPrimary = index === active
  const z = project.stationZ
  const showDiorama = focus > 0.12
  const showScreen = isPrimary && focus > 0.12

  return (
    <group position={[0, 0, z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} visible={focus > 0.04}>
        <ringGeometry args={[3, 5, 32]} />
        <meshStandardMaterial
          color="#161a23"
          emissive={project.accent}
          emissiveIntensity={0.04 + focus * 0.32}
          transparent
          opacity={0.4 + focus * 0.6}
          metalness={0.45}
          roughness={0.45}
        />
      </mesh>
      <mesh position={[0, 2.75, 0]} visible={focus > 0.08}>
        <boxGeometry args={[11, 0.05, 0.25]} />
        <meshStandardMaterial
          color={project.accent}
          emissive={project.accent}
          emissiveIntensity={0.15 + focus * 1.2}
          transparent
          opacity={0.5 + focus * 0.5}
        />
      </mesh>
      {showDiorama && (
        <group position={[index % 2 === 0 ? -4.25 : 4.25, 0, -0.5]}>
          <ProjectDiorama projectName={project.name} accent={project.accent} active={focus} />
        </group>
      )}
      {showScreen && <StationTerminal project={project} index={index} focus={focus} />}
    </group>
  )
}

export default function RunthroughScene({ progress, highlightIndex }: Props) {
  void highlightIndex
  return (
    <>
      <color attach="background" args={['#0a0c10']} />
      <fog attach="fog" args={['#0a0c10', 16, 60]} />
      <ambientLight intensity={0.34} />
      <directionalLight position={[4, 10, 8]} intensity={0.48} color="#eef0f4" />
      <CorridorFloor />
      <FloatingDust progress={progress} count={48} />
      {projects.map((_, i) => (
        <ProjectStage key={projects[i].name} index={i} progress={progress} />
      ))}
      <CameraRig progress={progress} />
    </>
  )
}
