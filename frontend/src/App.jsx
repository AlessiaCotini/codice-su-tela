import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import Fridge from './components/Fridge'
import Painting from './components/Painting'
import { useProjects } from './hooks/useProjects'
import Room from './components/Room'
import Walker from './components/Walker'


export default function App() {
  const projects = useProjects('it')
  const walkTarget = useRef(null)

  const walkTo = (point) => {
    walkTarget.current = {
      x: Math.max(-7.5, Math.min(7.5, point.x)),
      z: Math.max(-5.5, Math.min(5.5, point.z)),
    }
  }

  return (
    <Canvas camera={{ position: [0, 1.6, 1.4], fov: 60 }}>
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Suspense fallback={null}>
        <Room onFloorClick={walkTo} />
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

      <Walker target={walkTarget}/>
    </Canvas>
  )
}