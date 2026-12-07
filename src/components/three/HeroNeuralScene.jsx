import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Float, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function createSoftDotTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  gradient.addColorStop(0.45, 'rgba(255, 255, 255, 0.8)')
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function HolographicDisplayModel({ pointerRef, reducedMotion }) {
  const groupRef = useRef(null)
  const ringARef = useRef(null)
  const ringBRef = useRef(null)

  const rawTexture = useLoader(THREE.TextureLoader, '/images/hero-model.jpg')
  const heroTexture = useMemo(() => {
    const cloned = rawTexture.clone()
    cloned.colorSpace = THREE.SRGBColorSpace
    cloned.anisotropy = 8
    cloned.needsUpdate = true
    return cloned
  }, [rawTexture])

  const dotTexture = useMemo(() => createSoftDotTexture(), [])

  const { particlePositions, particleColors, floatingShapes } = useMemo(() => {
    const rand = mulberry32(412026)
    const palette = [
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#ec4899'),
      new THREE.Color('#c4b5fd'),
      new THREE.Color('#4a235a'),
    ]

    const count = 64
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const radius = 1.95 + rand() * 1.15
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = radius * Math.cos(phi) * 0.85
      pos[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

      const c = palette[i % palette.length]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }

    const shapes = [
      { pos: [-1.7, 1.15, 0.48], scale: 0.2, color: '#f472b6', type: 'octa' },
      { pos: [1.75, -1.05, 0.55], scale: 0.22, color: '#a78bfa', type: 'ico' },
      { pos: [1.62, 1.28, -0.4], scale: 0.16, color: '#f9a8d4', type: 'sphere' },
      { pos: [-1.62, -1.18, -0.38], scale: 0.17, color: '#7c3aed', type: 'box' },
    ]

    return {
      particlePositions: pos,
      particleColors: col,
      floatingShapes: shapes,
    }
  }, [])

  const orbitalGeometry = useMemo(() => {
    const segments = 96
    const pts = []
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(a) * 2.38, 0, Math.sin(a) * 2.38))
    }
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])

  useEffect(() => {
    return () => {
      heroTexture.dispose()
      dotTexture?.dispose()
      orbitalGeometry.dispose()
    }
  }, [heroTexture, dotTexture, orbitalGeometry])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!groupRef.current) return

    const targetX = pointerRef.current.y * 0.14
    const targetY = pointerRef.current.x * 0.22

    if (reducedMotion) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX * 0.4, 0.05)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY * 0.4 - 0.15, 0.05)
      return
    }

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -0.16 + Math.sin(t * 0.45) * 0.14 + targetY,
      0.045,
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.06 + Math.cos(t * 0.35) * 0.05 + targetX,
      0.045,
    )

    if (ringARef.current) ringARef.current.rotation.z = t * 0.12
    if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.09
  })

  return (
    <group ref={groupRef}>
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.18} floatIntensity={0.32}>
        {/* Deep plum & frosted lavender 3D display chassis */}
        <RoundedBox args={[2.88, 2.88, 0.18]} radius={0.14} smoothness={4}>
          <meshPhysicalMaterial
            color="#3b1d47"
            emissive="#7c3aed"
            emissiveIntensity={0.14}
            roughness={0.22}
            metalness={0.48}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </RoundedBox>

        {/* Subtle glowing lavender-pink outer glass frame */}
        <RoundedBox args={[2.98, 2.98, 0.11]} radius={0.16} smoothness={4}>
          <meshPhysicalMaterial
            color="#f5d0fe"
            roughness={0.12}
            metalness={0.05}
            transparent
            opacity={0.32}
            clearcoat={1}
          />
        </RoundedBox>

        {/* Front 3D holographic screen face */}
        <mesh position={[0, 0, 0.095]}>
          <planeGeometry args={[2.68, 2.68]} />
          <meshStandardMaterial
            map={heroTexture}
            roughness={0.28}
            metalness={0.08}
            emissive="#ffffff"
            emissiveMap={heroTexture}
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Back 3D holographic screen face so rotating 360 degrees stays rich */}
        <mesh position={[0, 0, -0.095]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.68, 2.68]} />
          <meshStandardMaterial
            map={heroTexture}
            roughness={0.28}
            metalness={0.08}
            emissive="#ffffff"
            emissiveMap={heroTexture}
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Raised 3D corner accent nodes on the front bezel */}
        {[
          [-1.34, 1.34, 0.11],
          [1.34, 1.34, 0.11],
          [-1.34, -1.34, 0.11],
          [1.34, -1.34, 0.11],
        ].map((corner, idx) => (
          <mesh key={idx} position={corner}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial
              color="#f9a8d4"
              emissive="#ec4899"
              emissiveIntensity={0.65}
            />
          </mesh>
        ))}
      </Float>

      {/* Floating 3D geometric satellites for multi-layer depth */}
      {floatingShapes.map((sat, idx) => (
        <Float
          key={idx}
          speed={reducedMotion ? 0 : 1.4 + idx * 0.25}
          rotationIntensity={0.75}
          floatIntensity={0.55}
        >
          <mesh position={sat.pos} scale={sat.scale}>
            {sat.type === 'octa' && <octahedronGeometry args={[1, 0]} />}
            {sat.type === 'ico' && <icosahedronGeometry args={[1, 0]} />}
            {sat.type === 'sphere' && <sphereGeometry args={[1, 24, 24]} />}
            {sat.type === 'box' && <boxGeometry args={[1.25, 1.25, 1.25]} />}
            <meshPhysicalMaterial
              color={sat.color}
              roughness={0.18}
              metalness={0.22}
              clearcoat={0.9}
            />
          </mesh>
        </Float>
      ))}

      {/* Orbiting neural particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          map={dotTexture}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      {/* Tilted orbital feature rings */}
      <group ref={ringARef} rotation={[Math.PI * 0.36, 0.22, 0.14]}>
        <lineLoop geometry={orbitalGeometry}>
          <lineBasicMaterial color="#c76d92" transparent opacity={0.34} />
        </lineLoop>
      </group>
      <group ref={ringBRef} rotation={[-Math.PI * 0.28, -0.35, 0.26]} scale={1.12}>
        <lineLoop geometry={orbitalGeometry}>
          <lineBasicMaterial color="#8b5cf6" transparent opacity={0.28} />
        </lineLoop>
      </group>
    </group>
  )
}

export default function HeroNeuralScene({ reducedMotion = false }) {
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.1, 5.5], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <ambientLight intensity={1.35} color="#fff7fc" />
      <directionalLight position={[4, 5, 5]} intensity={1.85} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={1.5} color="#f9a8d4" />
      <pointLight position={[3, 2, -3]} intensity={1.4} color="#c4b5fd" />
      <HolographicDisplayModel pointerRef={pointerRef} reducedMotion={reducedMotion} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  )
}
