import { useGLTF } from '@react-three/drei'

export default function Fridge({ position }) {
  const { scene } = useGLTF('/models/fridge.glb')
  return <primitive object={scene} position={position} />
}