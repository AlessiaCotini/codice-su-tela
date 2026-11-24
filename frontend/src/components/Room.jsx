import { useGLTF } from '@react-three/drei'

export default function Room({ onFloorClick }) {
  const { scene } = useGLTF('/models/room.glb')

  const handleClick = (e) => {
    if (e.delta > 5) return                 // era un trascinamento, non un clic
    const name = e.object.name
    if (name === 'Floor' || name === 'Rug') {
      e.stopPropagation()
      onFloorClick(e.point)
    }
  }

  return <primitive object={scene} onClick={handleClick} />
}