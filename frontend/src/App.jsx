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
import Hud from './components/Hud'
import { texts } from './data/texts'
import { paintingSpots } from './data/paintingSpots'

export default function App() {
  const [lang, setLang] = useState('it')
  const t = texts[lang]
  const projects = useProjects(lang)
  const walkTarget = useRef(null)

  const walkTo = (point) => {
    walkTarget.current = {
      x: Math.max(-7.5, Math.min(7.5, point.x)),
      z: Math.max(-5.5, Math.min(5.5, point.z)),
    }
  }

     const [selectedId, setSelectedId] = useState(null)
  const selected = projects.find((p) => p.id === selectedId) ?? null

  const openProject = (project, position, rotationY) => {
    walkTarget.current = {
      x: position[0] + Math.sin(rotationY) * 2.3,
      z: position[2] + Math.cos(rotationY) * 2.3,
      yaw: rotationY,
    }
    setSelectedId(project.id)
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

        {paintingSpots.map((spot, i) => {
          const p = projects[i]
          return p ? (
            <Painting key={p.id} project={p} image={`/paintings/${p.slug}.jpg`} {...spot} onSelect={openProject} />
          ) : (
            <Painting key={'wip-' + i} project={{ title: t.nextWork }} image="/paintings/wip.jpg" {...spot} />
          )
        })}

        <Environment preset="apartment" environmentIntensity={0.6} />
      </Suspense>

      <Walker target={walkTarget}/>
    </Canvas>
       <Hud lang={lang} t={t} onToggleLang={() => setLang(lang === 'it' ? 'en' : 'it')} />
      <ProjectPanel project={selected} onClose={() => setSelectedId(null)} t={t} />
    </>
  )
}