import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Sparkles, Stars, RoundedBox, Line } from '@react-three/drei'
import * as THREE from 'three'

const TEAL = '#00d4b8'
const TEAL_DIM = '#008f7a'
const BLACK = '#0a0a0a'

function LogoBars({ scrollProgress, mouse }) {
  const groupRef = useRef()

  const bars = useMemo(
    () => [
      { width: 2.2, x: -0.3, y: 1.8, teal: true, speed: 0.4, delay: 0 },
      { width: 1.6, x: 0.5, y: 1.2, teal: false, speed: 0.55, delay: 0.5 },
      { width: 2.8, x: -0.8, y: 0.6, teal: true, speed: 0.35, delay: 1 },
      { width: 1.4, x: 0.2, y: 0, teal: false, speed: 0.5, delay: 1.5 },
      { width: 2.0, x: -0.5, y: -0.6, teal: true, speed: 0.45, delay: 2 },
      { width: 1.8, x: 0.4, y: -1.2, teal: false, speed: 0.6, delay: 2.5 },
      { width: 2.4, x: -0.2, y: -1.8, teal: true, speed: 0.38, delay: 3 },
    ],
    []
  )

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    const mx = mouse.current.x * 0.4
    const my = mouse.current.y * 0.25

    groupRef.current.rotation.y = Math.sin(t * 0.12) * 0.25 + scrollProgress * 0.6 + mx
    groupRef.current.rotation.x = Math.cos(t * 0.08) * 0.12 - scrollProgress * 0.25 + my
    groupRef.current.position.y = Math.sin(t * 0.25) * 0.2 - scrollProgress * 1.5
    groupRef.current.position.x = 2.2 + mx * 0.5

    groupRef.current.children.forEach((child, i) => {
      if (!bars[i]) return
      child.position.x = bars[i].x + Math.sin(t * bars[i].speed + bars[i].delay) * 0.1
      child.position.y = bars[i].y + Math.cos(t * bars[i].speed * 0.7 + bars[i].delay) * 0.06
    })
  })

  return (
    <group ref={groupRef}>
      {bars.map((bar, i) => (
        <RoundedBox
          key={i}
          args={[bar.width, 0.22, 0.22]}
          radius={0.11}
          smoothness={4}
          position={[bar.x, bar.y, 0]}
        >
          <meshStandardMaterial
            color={bar.teal ? TEAL : BLACK}
            emissive={bar.teal ? TEAL : '#1a1a1a'}
            emissiveIntensity={bar.teal ? 1.2 : 0.15}
            metalness={0.9}
            roughness={0.15}
          />
        </RoundedBox>
      ))}
    </group>
  )
}

function CoreOrb({ scrollProgress }) {
  const ref = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ref.current) {
      ref.current.rotation.y = t * 0.15
      ref.current.rotation.x = Math.sin(t * 0.2) * 0.2
      const scale = 1 + Math.sin(t * 0.8) * 0.05 - scrollProgress * 0.3
      ref.current.scale.setScalar(Math.max(0.3, scale))
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.8 + Math.sin(t * 0.6) * 0.15)
    }
  })

  return (
    <group position={[-2.8, 0.5, -1]}>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.06} />
      </mesh>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.45, 1]} />
        <meshStandardMaterial
          color={TEAL_DIM}
          emissive={TEAL}
          emissiveIntensity={0.8}
          metalness={1}
          roughness={0.1}
          wireframe
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color={TEAL}
          emissive={TEAL}
          emissiveIntensity={1.5}
          metalness={0.5}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </group>
  )
}

function ParticleField({ count = 1200 }) {
  const ref = useRef()

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const sz = new Float32Array(count)
    const teal = new THREE.Color(TEAL)
    const dim = new THREE.Color(TEAL_DIM)
    const gray = new THREE.Color('#222222')

    for (let i = 0; i < count; i++) {
      const radius = 8 + Math.random() * 18
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6
      pos[i * 3 + 2] = radius * Math.cos(phi)

      const roll = Math.random()
      const c = roll > 0.85 ? teal : roll > 0.6 ? dim : gray
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
      sz[i] = Math.random() * 0.06 + 0.02
    }
    return [pos, col, sz]
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.015
    ref.current.rotation.x = Math.sin(t * 0.08) * 0.03
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function OrbitRings({ scrollProgress }) {
  const g1 = useRef()
  const g2 = useRef()
  const g3 = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const sp = 1 + scrollProgress * 0.5
    if (g1.current) {
      g1.current.rotation.x = t * 0.18 * sp
      g1.current.rotation.z = t * 0.12
    }
    if (g2.current) {
      g2.current.rotation.y = t * 0.22 * sp
      g2.current.rotation.x = t * 0.08
    }
    if (g3.current) {
      g3.current.rotation.z = t * 0.15 * sp
      g3.current.rotation.y = t * 0.1
    }
  })

  const ringMat = (opacity, intensity) => (
    <meshStandardMaterial
      color={TEAL}
      emissive={TEAL}
      emissiveIntensity={intensity}
      transparent
      opacity={opacity}
      side={THREE.DoubleSide}
    />
  )

  return (
    <group position={[-3.5, -0.5, -3]}>
      <mesh ref={g1}>
        <torusGeometry args={[2.8, 0.018, 8, 120]} />
        {ringMat(0.45, 0.6)}
      </mesh>
      <mesh ref={g2} rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[3.6, 0.012, 8, 120]} />
        {ringMat(0.25, 0.35)}
      </mesh>
      <mesh ref={g3} rotation={[0.4, Math.PI / 4, Math.PI / 5]}>
        <torusGeometry args={[2.0, 0.022, 8, 80]} />
        {ringMat(0.35, 0.5)}
      </mesh>
    </group>
  )
}

function DataLines() {
  const lines = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * Math.PI * 2
      const r = 4 + Math.random() * 2
      return [
        [Math.cos(angle) * r, Math.sin(angle) * r * 0.5, -2],
        [Math.cos(angle) * r * 0.3, Math.sin(angle) * r * 0.15, 1],
        [0, 0, 2],
      ]
    })
  }, [])

  return (
    <group>
      {lines.map((points, i) => (
        <Line
          key={i}
          points={points}
          color={TEAL}
          lineWidth={1}
          transparent
          opacity={0.15}
        />
      ))}
    </group>
  )
}

function FloatingShapes() {
  const shapes = useMemo(
    () => [
      { pos: [4, 2, -3], scale: 0.2, speed: 1.2 },
      { pos: [-5, -1.5, -2], scale: 0.15, speed: 0.9 },
      { pos: [3, -2.5, -4], scale: 0.18, speed: 1.5 },
      { pos: [-4, 2.5, -5], scale: 0.12, speed: 1.1 },
    ],
    []
  )

  return (
    <>
      {shapes.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={0.6} floatIntensity={0.8}>
          <mesh position={s.pos} scale={s.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={TEAL}
              emissive={TEAL}
              emissiveIntensity={0.5}
              metalness={0.8}
              roughness={0.2}
              wireframe
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function GridFloor({ scrollProgress }) {
  const ref = useRef()

  useFrame(() => {
    if (ref.current) {
      ref.current.position.y = -3.5 - scrollProgress * 2
    }
  })

  return (
    <gridHelper
      ref={ref}
      args={[50, 50, TEAL, '#151515']}
      position={[0, -3.5, 0]}
    />
  )
}

function CameraRig({ scrollProgress, mouse }) {
  useFrame((state) => {
    const t = state.clock.elapsedTime
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouse.current.x * 0.8,
      0.04
    )
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      mouse.current.y * 0.5 - scrollProgress * 1.2,
      0.04
    )
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      8 - scrollProgress * 2 + Math.sin(t * 0.1) * 0.1,
      0.03
    )
    state.camera.lookAt(0, -scrollProgress * 0.5, 0)
  })
  return null
}

export default function Scene3D({ scrollProgress = 0, mouse }) {
  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 6, 32]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[8, 6, 6]} intensity={1.5} color={TEAL} distance={30} />
      <pointLight position={[-8, -4, 4]} intensity={0.6} color="#ffffff" distance={25} />
      <spotLight
        position={[0, 10, 5]}
        angle={0.35}
        penumbra={1}
        intensity={1.2}
        color={TEAL}
        castShadow={false}
      />
      <directionalLight position={[0, -5, 5]} intensity={0.2} color={TEAL_DIM} />

      <CameraRig scrollProgress={scrollProgress} mouse={mouse} />

      <Stars radius={60} depth={40} count={2000} factor={3} saturation={0} fade speed={0.4} />
      <Sparkles
        count={80}
        scale={[14, 8, 8]}
        size={2}
        speed={0.3}
        color={TEAL}
        opacity={0.4}
      />

      <ParticleField />
      <OrbitRings scrollProgress={scrollProgress} />
      <LogoBars scrollProgress={scrollProgress} mouse={mouse} />
      <CoreOrb scrollProgress={scrollProgress} />
      <DataLines />
      <FloatingShapes />
      <GridFloor scrollProgress={scrollProgress} />
    </>
  )
}
