import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function LavenderLattice() {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const pointsRef = useRef(null)

  const nodePositions = useMemo(() => {
    const geom = new THREE.IcosahedronGeometry(1.45, 1)
    const pos = geom.attributes.position.array.slice()
    geom.dispose()
    return new Float32Array(pos)
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.22
      outerRef.current.rotation.x = Math.sin(t * 0.2) * 0.2
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.34
      innerRef.current.rotation.z = t * 0.16
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.22
      pointsRef.current.rotation.x = Math.sin(t * 0.2) * 0.2
    }
  })

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.35} />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#c76d92" size={0.095} transparent opacity={0.92} sizeAttenuation />
      </points>

      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.25}>
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.78, 0]} />
          <meshPhysicalMaterial
            color="#f9a8d4"
            emissive="#8b5cf6"
            emissiveIntensity={0.18}
            roughness={0.2}
            metalness={0.18}
            clearcoat={0.85}
          />
        </mesh>
      </Float>
    </group>
  )
}

export default function DataLatticeScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.1], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <ambientLight intensity={1.1} color="#fff5fa" />
      <directionalLight position={[3, 4, 4]} intensity={1.7} color="#ffffff" />
      <pointLight position={[-3, -2, -2]} intensity={1.4} color="#c4b5fd" />
      <LavenderLattice />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  )
}
