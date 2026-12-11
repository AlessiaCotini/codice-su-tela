import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'                       // NUOVO
import { MeshStandardMaterial, SRGBColorSpace } from 'three'
import { Text, useGLTF, useTexture } from '@react-three/drei'

export default function Painting({ project, image, position, rotation = [0, 0, 0], scale = 1, onSelect }) {
  const { scene } = useGLTF('/models/frame.glb')
  const texture = useTexture(image)

  const lift = useRef()     // NUOVO: il gruppo che si stacca dal muro
  const label = useRef()    // NUOVO: il testo della targhetta
  const glow = useRef(0)    // NUOVO: il "bagliore", da 0 (lontano) a 1 (vicino)
   const spot = useRef()     // il faretto
  const aim = useRef()      // il punto invisibile dove punta

  useEffect(() => {
    if (spot.current && aim.current) spot.current.target = aim.current
  }, [])

  const { model, lamp } = useMemo(() => {
    texture.colorSpace = SRGBColorSpace
    texture.flipY = false
    texture.needsUpdate = true

    const copy = scene.clone()
    let lampMaterial = null
    copy.traverse((obj) => {
      if (obj.name === 'PaintingCanvas') {
        obj.material = new MeshStandardMaterial({ map: texture, roughness: 0.85 })
      }
      if (obj.name === 'LampGlow') {                                // NUOVO
        obj.material = obj.material.clone()                         // ogni quadro la sua lampada
        lampMaterial = obj.material
      }
    })
    return { model: copy, lamp: lampMaterial }
  }, [scene, texture])

  // a ogni fotogramma, quanto sei vicina?
  useFrame((state, dt) => {
    const cam = state.camera.position
    const distance = Math.hypot(cam.x - position[0], cam.z - position[2])
    const target = Math.min(1, Math.max(0, (4.5 - distance) / 2))   // 0 lontano, 1 vicino
    glow.current += (target - glow.current) * Math.min(1, dt * 3)   // arrivaci dolcemente
    const g = glow.current

    if (lamp) lamp.emissiveIntensity = 0.1 + g * 4                  // la lampada si accende
    if (lift.current) lift.current.position.z = g * 0.06            // il quadro si stacca di 6 cm
    if (label.current) label.current.fillOpacity = 0.3 + g * 0.7    // la targhetta si legge bene
    if (spot.current) spot.current.intensity = g * 6 
  })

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
      <group ref={lift}>                                            {/* NUOVO */}
        <primitive object={model} />
        <Text ref={label} position={[0.68, -0.51, 0.01]} fontSize={0.045} maxWidth={0.26} color="#3b2a1e">
          {project.title}
        </Text>
        <spotLight
          ref={spot}
          position={[0, 0.7, 0.2]}
          angle={0.7}
          penumbra={0.8}
          distance={3}
          decay={1}
          color="#ffd9a0"
          intensity={0}
        />
        <object3D ref={aim} position={[0, -0.15, 0]} />
      </group>
    </group>
  )
}