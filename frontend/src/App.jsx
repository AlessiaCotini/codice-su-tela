import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import Fridge from './components/Fridge'
import Painting from './components/Painting'
import { useProjects } from './hooks/useProjects'
import Room from './components/Room'
export default function App() {
  const projects = useProjects('it')

  return (
    <Canvas camera={{ position: [0, 1.6, -1], fov: 60 }}>
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Suspense fallback={null}>
        <Room />
         <Fridge position={[6.55, 0, 5.62]} rotation={[0, Math.PI, 0]} />

        {projects.map((p, i) => (
          <Painting
            key={p.id}
            project={p}
              position={[(i - (projects.length - 1) / 2) * 2.2, 1.75, -5.99]}
          />
        ))}

        <Environment preset="apartment" environmentIntensity={0.6} />
      </Suspense>

      <OrbitControls target={[0, 1.6, -6]} />
    </Canvas>
  )
}