import { Suspense, useRef, useState} from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows, Loader } from '@react-three/drei'
import Painting from './components/Painting'
import { useProjects } from './hooks/useProjects'
import Room from './components/Room'
import Walker from './components/Walker'
import Model from './components/Model'
import { furniture } from './data/furniture'
import ProjectPanel from './components/ProjectPanel'
import Hud from './components/Hud'
import Welcome from './components/Welcome'
import { texts } from './data/texts'
import { profile } from './data/profile'
import { paintingSpots } from './data/paintingSpots'
import AboutPanel from './components/AboutPanel'
import PaintingBoundary from './components/PaintingBoundary'

// dove sta il quadro "Chi sono"
const aboutSpot = { position: [-7.99, 1.75, -1], rotation: [0, Math.PI / 2, 0], scale: 1.1 }

export default function App() {
  const [entered, setEntered] = useState(false)
  const [showContacts, setShowContacts] = useState(false)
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
  
  const about = { id: 'about', title: profile.name }
  const selected = projects.find((p) => p.id === selectedId)

  const openProject = (project, position, rotationY) => {
    walkTarget.current = {
      x: position[0] + Math.sin(rotationY) * 2.3,
      z: position[2] + Math.cos(rotationY) * 2.3,
      yaw: rotationY,
    }
    setSelectedId(project.id)
  }

  // dal menù: il progetto i è appeso al chiodo i
  const openFromMenu = (project, i) => {
    const spot = paintingSpots[i]
    setEntered(true)
    openProject(project, spot.position, spot.rotation?.[1] ?? 0)
  }

  const openAbout = (contacts = false) => {
    setEntered(true)
    setShowContacts(contacts)
    openProject(about, aboutSpot.position, aboutSpot.rotation[1])
  }

  return (
    <>
    <Canvas camera={{ position: [0, 1.6, 1.4], fov: 60 }}>
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <hemisphereLight args={['#fff6e8', '#e8dcc8', 0.6]} />

      <Suspense fallback={null}>
        <Room onFloorClick={walkTo} />
          {furniture.map((item, i) => (
          <Model key={item.url + i} {...item} />
        ))}

         {paintingSpots.map((spot, i) => {
          const p = projects[i]
          return (
            <PaintingBoundary key={p ? p.id : 'wip-' + i}>
              {p ? (
                <Painting project={p} kind={t.project} image={`/paintings/${p.slug}.jpg`} {...spot} onSelect={openProject} />
              ) : (
                <Painting project={{ title: t.nextWork }} kind={t.comingSoon} image={spot.emptyImage} {...spot} />
              )}
            </PaintingBoundary>
          )
        })}

        <Painting
          project={about}
          kind={t.aboutTitle}
          image="/paintings/about.jpg"
          {...aboutSpot}
          onSelect={() => openAbout()}
        />

        
         <Environment files="/hdr/lebombo_1k.hdr" environmentIntensity={0.6} />
         <ContactShadows position={[0, 0.01, 0]} scale={[16, 12]} far={1.5} resolution={1024} blur={2.5} opacity={0.45} frames={1} />
      
      </Suspense>

      <Walker target={walkTarget}/>
    </Canvas>

      <Loader />
     
      <Hud
        lang={lang}
        t={t}
        projects={projects}
        onToggleLang={() => setLang(lang === 'it' ? 'en' : 'it')}
        onProject={openFromMenu}
        onAbout={() => openAbout()}
        onContacts={() => openAbout(true)}
        showHint={entered && !selectedId}
      />

      <ProjectPanel project={selected} onClose={() => setSelectedId(null)} t={t} />
      {selectedId === 'about' && <AboutPanel showContacts={showContacts} onClose={() => setSelectedId(null)} t={t} />}
      {!entered && <Welcome t={t} onEnter={() => setEntered(true)} onAbout={() => openAbout()} />}
      </>
  )
}