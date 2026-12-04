import * as THREE from 'three'
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

type Props = {
  progress: number
  count?: number
}

/** Lightweight particles — no per-vertex deformation. */
export default function FloatingDust({ progress, count = 56 }: Props) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const buf = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      buf[i * 3] = (Math.random() - 0.5) * 10
      buf[i * 3 + 1] = Math.random() * 3.2 + 0.2
      buf[i * 3 + 2] = -Math.random() * 68 - 8
    }
    return buf
  }, [count])

  useFrame(() => {
    if (!pointsRef.current) return
    pointsRef.current.position.z = progress * 6
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#8b7cf6"
        transparent
        opacity={0.4}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}
