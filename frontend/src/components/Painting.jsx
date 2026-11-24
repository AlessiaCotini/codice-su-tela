import { useMemo } from 'react'
import { Text, useGLTF } from '@react-three/drei'

export default function Painting({ project, position }) {
  const { scene } = useGLTF('/models/frame.glb')
  const frame = useMemo(() => scene.clone(), [scene])

  return (
    <group position={position}>
      <primitive object={frame} />
      <Text position={[0.68, -0.51, 0.01]} fontSize={0.035} maxWidth={0.25} color="#3b2a1e">
        {project.title}
      </Text>
    </group>
  )
}