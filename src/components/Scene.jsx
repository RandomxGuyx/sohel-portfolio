import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function GalaxyParticles() {
  const ref = useRef()
  const count = 1800

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const color = new THREE.Color()

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 0.2 + Math.random() * 1.8
      const arm = Math.floor(Math.random() * 3)
      const armAngle = angle + arm * ((Math.PI * 2) / 3)
      const spiralFactor = radius * 1.2

      positions[i * 3] = Math.cos(armAngle + spiralFactor) * radius * 0.8
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7
      positions[i * 3 + 2] = Math.sin(armAngle + spiralFactor) * radius * 0.8

      const t = Math.random()
      if (t < 0.56) color.set('#f8fafc')
      else if (t < 0.86) color.set('#94a3b8')
      else color.set('#38bdf8')
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }
    return { positions, colors }
  }, [])

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0009
      const scroll = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1)
      ref.current.position.y = scroll * -3
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} vertexColors transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function CylinderRings() {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.05
    }
  })

  const rings = [
    { y: -3, radius: 2.2, color: '#e2e8f0', opacity: 0.08 },
    { y: -1.5, radius: 2.0, color: '#38bdf8', opacity: 0.08 },
    { y: 0, radius: 2.2, color: '#f8fafc', opacity: 0.1 },
    { y: 1.5, radius: 2.0, color: '#64748b', opacity: 0.07 },
    { y: 3, radius: 2.2, color: '#e2e8f0', opacity: 0.08 },
  ]

  return (
    <group ref={groupRef}>
      {rings.map((r, i) => (
        <mesh key={i} position={[0, r.y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r.radius, 0.02, 8, 100]} />
          <meshBasicMaterial color={r.color} transparent opacity={r.opacity} />
        </mesh>
      ))}
    </group>
  )
}

function NebulaClouds() {
  const ref = useRef()
  const count = 250

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const r = 0.5 + Math.random() * 1.5
      arr[i * 3] = Math.cos(theta) * r * 0.9
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7
      arr[i * 3 + 2] = Math.sin(theta) * r * 0.9
    }
    return arr
  }, [])

  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.0008 })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#475569" transparent opacity={0.14} sizeAttenuation />
    </points>
  )
}

function EnergyRing() {
  const ref = useRef()
  const count = 80
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      arr[i * 3] = Math.cos(angle) * 2.15
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8
      arr[i * 3 + 2] = Math.sin(angle) * 2.15
    }
    return arr
  }, [])

  useFrame(() => { if (ref.current) ref.current.rotation.y -= 0.002 })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#e2e8f0" transparent opacity={0.22} sizeAttenuation />
    </points>
  )
}

function CylinderGlow() {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.001
      const pulse = Math.sin(state.clock.elapsedTime * 0.5) * 0.04
      ref.current.scale.set(1 + pulse, 1, 1 + pulse)
    }
  })

  return (
    <group ref={ref}>
      <mesh>
        <cylinderGeometry args={[2.3, 2.3, 8, 64, 1, true]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.025} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[1.8, 1.8, 8, 32, 1, true]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Asteroids() {
  const refs = useRef([])
  const data = useMemo(() =>
    Array.from({ length: 12 }, () => ({
      pos: [(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8 - 4],
      speed: 0.003 + Math.random() * 0.005,
      size: 0.06 + Math.random() * 0.1,
    })), [])

  useFrame(() => {
    refs.current.forEach((r, i) => {
      if (r) {
        r.rotation.x += data[i].speed
        r.rotation.y += data[i].speed * 0.7
      }
    })
  })

  return (
    <>
      {data.map((d, i) => (
        <mesh key={i} ref={(r) => (refs.current[i] = r)} position={d.pos}>
          <dodecahedronGeometry args={[d.size, 0]} />
          <meshStandardMaterial color="#1a1a3e" emissive="#0a0a2e" roughness={0.9} />
        </mesh>
      ))}
    </>
  )
}

function CameraRig() {
  const { camera } = useThree()
  useFrame(() => {
    const scroll = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1)
    const targetY = -scroll * 4
    camera.position.y += (targetY - camera.position.y) * 0.04
    camera.position.z = 7 + Math.sin(scroll * Math.PI) * 0.5
    camera.lookAt(0, camera.position.y, 0)
  })
  return null
}

function SceneContents() {
  return (
    <>
      <color attach="background" args={['#020308']} />
      <fog attach="fog" args={['#020308', 9, 24]} />

      <ambientLight intensity={0.08} />
      <pointLight position={[0, 3, 0]} color="#e2e8f0" intensity={1.2} distance={6} />
      <pointLight position={[0, -3, 0]} color="#38bdf8" intensity={0.45} distance={6} />
      <pointLight position={[3, 0, 3]} color="#64748b" intensity={0.25} distance={5} />

      <Stars radius={80} depth={50} count={2600} factor={2.2} saturation={0} fade speed={0.45} />
      <Sparkles count={28} scale={[4, 8, 4]} size={0.75} speed={0.18} color="#f8fafc" opacity={0.35} />

      <CylinderGlow />
      <GalaxyParticles />
      <NebulaClouds />
      <CylinderRings />
      <EnergyRing />
      <Asteroids />
      <CameraRig />
    </>
  )
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
      style={{ background: '#020308' }}
    >
      <Suspense fallback={null}>
        <SceneContents />
      </Suspense>
    </Canvas>
  )
}
