import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import RunthroughScene from './RunthroughScene'

type Props = {
  progress: number
  highlightIndex: number
  active: boolean
}

function InvalidateOnProgress({ progress }: { progress: number }) {
  const { invalidate } = useThree()
  useEffect(() => {
    invalidate()
  }, [progress, invalidate])
  return null
}

export default function WalkthroughCanvas({ progress, highlightIndex, active }: Props) {
  return (
    <Canvas
      className="absolute inset-0 w-full h-full"
      dpr={active ? [1, 1.65] : [1, 1.25]}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      camera={{ fov: 54, position: [0, 1.68, 14], near: 0.1, far: 120 }}
      onCreated={({ gl }) => gl.setClearColor('#0a0c10')}
    >
      <InvalidateOnProgress progress={progress} />
      <RunthroughScene progress={progress} highlightIndex={highlightIndex} />
    </Canvas>
  )
}
