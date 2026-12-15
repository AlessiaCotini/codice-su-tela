import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

const EYE_HEIGHT = 1.6   // altezza degli occhi, in metri
const SPEED = 2.4        // velocità di camminata, metri al secondo

export default function Walker({ target }) {
  const { camera, gl, size } = useThree()
  const look = useRef({ yaw: 0, pitch: 0, dragging: false, x: 0, y: 0 })
  
  
  // schermo in verticale: allarga la visuale
  useEffect(() => {
    camera.fov = size.width < size.height ? 80 : 60
    camera.updateProjectionMatrix()
  }, [camera, size])


  // trascinare = girare la testa
  useEffect(() => {
    camera.rotation.order = 'YXZ'
    const canvas = gl.domElement

    const onDown = (e) => {
      look.current.dragging = true
      look.current.x = e.clientX
      look.current.y = e.clientY
    }
    const onMove = (e) => {
      const l = look.current
      if (!l.dragging) return
      l.yaw += (e.clientX - l.x) * 0.004
      l.pitch = Math.max(-1, Math.min(1, l.pitch + (e.clientY - l.y) * 0.004))
      l.x = e.clientX
      l.y = e.clientY
    }
    const onUp = () => {
      look.current.dragging = false
    }

    canvas.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [camera, gl])

  // 2) a ogni fotogramma: orienta la camera e avvicinala al punto di arrivo
  useFrame((_, dt) => {
    const t = target.current
    let arrived = true

    if (t) {
      // 1) camminare verso il punto
      const dx = t.x - camera.position.x
      const dz = t.z - camera.position.z
      const dist = Math.hypot(dx, dz)
      if (dist > 0.05) {
        arrived = false
        const step = Math.min(dist, SPEED * dt)
        camera.position.x += (dx / dist) * step
        camera.position.z += (dz / dist) * step
      }

      // 2) se il punto ha una direzione, girare dolcemente lo sguardo
      if (t.yaw !== undefined) {
        let diff = t.yaw - look.current.yaw
        diff = Math.atan2(Math.sin(diff), Math.cos(diff))   // gira dalla parte più corta
        look.current.yaw += diff * Math.min(1, dt * 4)
        look.current.pitch += (0 - look.current.pitch) * Math.min(1, dt * 4)
        if (Math.abs(diff) > 0.01) arrived = false
      }

      if (arrived) target.current = null
    }

    camera.rotation.set(look.current.pitch, look.current.yaw, 0)
    camera.position.y = EYE_HEIGHT
  })

  return null
}