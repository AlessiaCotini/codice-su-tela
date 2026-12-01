import { Suspense, useRef, useState} from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import Painting from './components/Painting'
import { useProjects } from './hooks/useProjects'
import Room from './components/Room'
import Walker from './components/Walker'
import Model from './components/Model'
import { furniture } from './data/furniture'
import ProjectPanel from './components/ProjectPanel'


export default function App() {
  const projects = useProjects('it')
  const walkTarget = useRef(null)

  const walkTo = (point) => {
    walkTarget.current = {
      x: Math.max(-7.5, Math.min(7.5, point.x)),
      z: Math.max(-5.5, Math.min(5.5, point.z)),
    }
  }

    const [selected, setSelected] = useState(null)

  const openProject = (project, position, rotationY) => {
    walkTarget.current = {
      x: position[0] + Math.sin(rotationY) * 2.3,
      z: position[2] + Math.cos(rotationY) * 2.3,
      yaw: rotationY,
    }
    setSelected(project)
  }

  return (
    <>
    <Canvas camera={{ position: [0, 1.6, 1.4], fov: 60 }}>
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Suspense fallback={null}>
        <Room onFloorClick={walkTo} />
          {furniture.map((item, i) => (
          <Model key={item.url + i} {...item} />
        ))}

        {projects.map((p, i) => (
          <Painting
            key={p.id}
            project={p}
            position={[(i - (projects.length - 1) / 2) * 2.2, 1.75, -5.99]}
            onSelect={openProject}
          />
        ))}

        <Environment preset="apartment" environmentIntensity={0.6} />
      </Suspense>

      <Walker target={walkTarget}/>
    </Canvas>
     <ProjectPanel project={selected} onClose={() => setSelected(null)} />
    </>
  )
}