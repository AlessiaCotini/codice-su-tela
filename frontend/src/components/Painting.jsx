import { useMemo } from 'react'
import { Text, useGLTF } from '@react-three/drei'

export default function Painting({ project, position, rotation = [0,0,0], onSelect }) {
  const { scene } = useGLTF('/models/frame.glb')
  const frame = useMemo(() => scene.clone(), [scene])

  const handleClick = (e) => {
    if(e.delta > 5) return
    e.stopPropagation()
    onSelect(project, position, rotation[1])
  }

  return (
    <group 
    position={position}
    rotation={rotation}
    onClick={handleClick}
    onPointerOver={()=>(document.body.style.cursor = 'pointer')}
    onPointerOut={()=>(document.body.style.cursor = 'auto')}
    >
      <primitive object={frame} />
      <Text position={[0.68, -0.51, 0.01]} fontSize={0.035} maxWidth={0.25} color="#3b2a1e">
        {project.title}
      </Text>
    </group>
  )
}