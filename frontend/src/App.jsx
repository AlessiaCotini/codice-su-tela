import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import Fridge from './components/Fridge'
import Painting from './components/Painting'
import { useProjects } from './hooks/useProjects'

export default function App() {
  const projects = useProjects('it')

  return (
    <Canvas camera={{ position: [0, 1.6, 4], fov: 50 }}>
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Suspense fallback={null}>
        <Fridge position={[2.8, 0, 0]} />

        {projects.map((p, i) => (
          <Painting
            key={p.id}
            project={p}
            position={[(i - (projects.length - 1) / 2) * 1.6, 1.6, -1]}
          />
        ))}

        <Environment preset="apartment" environmentIntensity={0.6} />
      </Suspense>

      <OrbitControls target={[0, 1.4, -1]} />
    </Canvas>
  )
}