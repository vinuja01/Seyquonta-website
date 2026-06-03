import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const TEAL = '#00d4b8'
const BLACK = '#050505'

function LogoBars({ scrollProgress }) {
  const groupRef = useRef()

  const bars = useMemo(
    () => [
      { width: 2.2, x: -0.3, y: 1.8, color: TEAL, speed: 0.4 },
      { width: 1.6, x: 0.5, y: 1.2, color: BLACK, speed: 0.55 },
      { width: 2.8, x: -0.8, y: 0.6, color: TEAL, speed: 0.35 },
      { width: 1.4, x: 0.2, y: 0, color: BLACK, speed: 0.5 },
      { width: 2.0, x: -0.5, y: -0.6, color: TEAL, speed: 0.45 },
      { width: 1.8, x: 0.4, y: -1.2, color: BLACK, speed: 0.6 },
      { width: 2.4, x: -0.2, y: -1.8, color: TEAL, speed: 0.38 },
    ],
    []
  )

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.3 + scrollProgress * 0.5
    groupRef.current.rotation.x = Math.cos(t * 0.1) * 0.15 - scrollProgress * 0.2
    groupRef.current.position.y = Math.sin(t * 0.3) * 0.15

    groupRef.current.children.forEach((child, i) => {
      child.position.x = bars[i].x + Math.sin(t * bars[i].speed + i) * 0.08
      child.position.y = bars[i].y + Math.cos(t * bars[i].speed * 0.8 + i) * 0.05
    })
  })

  return (
    <group ref={groupRef} position={[2.5, 0, 0]}>
      {bars.map((bar, i) => (
        <mesh key={i} position={[bar.x, bar.y, 0]}>
          <boxGeometry args={[bar.width, 0.18, 0.18]} />
          <meshStandardMaterial
            color={bar.color}
            emissive={bar.color === TEAL ? TEAL : '#111'}
            emissiveIntensity={bar.color === TEAL ? 0.6 : 0.1}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  )
}

function ParticleField({ count = 800 }) {
  const ref = useRef()

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const tealColor = new THREE.Color(TEAL)
    const grayColor = new THREE.Color('#333333')

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20

      const c = Math.random() > 0.7 ? tealColor : grayColor
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return [pos, col]
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.02
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

function FloatingRings() {
  const ring1 = useRef()
  const ring2 = useRef()
  const ring3 = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.2
      ring1.current.rotation.z = t * 0.15
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.25
      ring2.current.rotation.x = t * 0.1
    }
    if (ring3.current) {
      ring3.current.rotation.z = t * 0.18
      ring3.current.rotation.y = t * 0.12
    }
  })

  return (
    <group position={[-3, 0, -2]}>
      <mesh ref={ring1}>
        <torusGeometry args={[2.5, 0.02, 16, 100]} />
        <meshStandardMaterial color={TEAL} emissive={TEAL} emissiveIntensity={0.4} transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.2, 0.015, 16, 100]} />
        <meshStandardMaterial color={TEAL} emissive={TEAL} emissiveIntensity={0.25} transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring3} rotation={[0, Math.PI / 4, Math.PI / 6]}>
        <torusGeometry args={[1.8, 0.025, 16, 80]} />
        <meshStandardMaterial color="#ffffff" emissive={TEAL} emissiveIntensity={0.15} transparent opacity={0.2} />
      </mesh>
    </group>
  )
}

function GridFloor() {
  return (
    <gridHelper args={[40, 40, '#00d4b8', '#111111']} position={[0, -4, 0]} rotation={[0, 0, 0]} />
  )
}

export default function Scene3D({ scrollProgress = 0 }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color={TEAL} />
      <pointLight position={[-10, -5, 5]} intensity={0.5} color="#ffffff" />
      <spotLight position={[0, 8, 4]} angle={0.4} penumbra={1} intensity={0.8} color={TEAL} />

      <ParticleField />
      <FloatingRings />
      <LogoBars scrollProgress={scrollProgress} />
      <GridFloor />

      <fog attach="fog" args={['#050505', 8, 28]} />
    </>
  )
}
