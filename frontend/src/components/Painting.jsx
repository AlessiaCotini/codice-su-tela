import { useMemo } from 'react'
import { MeshStandardMaterial, SRGBColorSpace } from 'three'
import { Text, useGLTF, useTexture } from '@react-three/drei'

export default function Painting({ project, image, position, rotation = [0, 0, 0], scale = 1, onSelect }) {
  const { scene } = useGLTF('/models/frame.glb')
  const texture = useTexture(image)

  const frame = useMemo(() => {
    texture.colorSpace = SRGBColorSpace
    texture.flipY = false
    texture.needsUpdate = true

    const copy = scene.clone()
    copy.traverse((obj) => {
      if (obj.name === 'PaintingCanvas') {
        obj.material = new MeshStandardMaterial({ map: texture, roughness: 0.85 })
      }
    })
    return copy
  }, [scene, texture])

  const handleClick = (e) => {
    if (e.delta > 5) return
    e.stopPropagation()
    onSelect?.(project, position, rotation[1])
  }

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={handleClick}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      <primitive object={frame} />
      <Text position={[0.68, -0.51, 0.01]} fontSize={0.045} maxWidth={0.26} color="#3b2a1e">
        {project.title}
      </Text>
    </group>
  )
}