import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'

function FallbackCar({ color = '#dc2626' }) {
  const carRef = useRef()

  useFrame((state) => {
    if (carRef.current) {
      carRef.current.rotation.y += 0.003
      carRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.04
    }
  })

  return (
    <group ref={carRef} scale={1.2}>
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[3.8, 0.55, 1.55]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.22} />
      </mesh>

      <mesh position={[1.3, 0.65, 0]}>
        <boxGeometry args={[1.3, 0.25, 1.35]} />
        <meshStandardMaterial color={color} metalness={0.75} roughness={0.2} />
      </mesh>

      <mesh position={[-0.35, 0.9, 0]}>
        <boxGeometry args={[1.25, 0.7, 1.15]} />
        <meshStandardMaterial color="#111827" metalness={0.3} roughness={0.1} />
      </mesh>

      <mesh position={[0.15, 1.05, 0]}>
        <boxGeometry args={[0.75, 0.38, 1.18]} />
        <meshStandardMaterial
          color="#60a5fa"
          metalness={0.1}
          roughness={0.05}
          transparent
          opacity={0.28}
        />
      </mesh>

      {[
        [1.25, -0.02, 0.82],
        [1.25, -0.02, -0.82],
        [-1.35, -0.02, 0.82],
        [-1.35, -0.02, -0.82],
      ].map((pos, index) => (
        <mesh key={index} position={pos} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.28, 48]} />
          <meshStandardMaterial color="#050505" metalness={0.6} roughness={0.32} />
        </mesh>
      ))}

      <mesh position={[2.04, 0.52, 0.48]}>
        <boxGeometry args={[0.05, 0.12, 0.42]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>

      <mesh position={[2.04, 0.52, -0.48]}>
        <boxGeometry args={[0.05, 0.12, 0.42]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>
    </group>
  )
}

function GLBCar({ modelPath, scale = 1.4 }) {
  const modelRef = useRef()
  const { scene } = useGLTF(modelPath)

  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.002
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.03
    }
  })

  return (
    <primitive
      ref={modelRef}
      object={scene}
      scale={scale}
      position={[0, -0.5, 0]}
    />
  )
}

function CarModel({ color = '#dc2626', modelPath = '' }) {
  if (!modelPath) {
    return <FallbackCar color={color} />
  }

  return <GLBCar modelPath={modelPath} />
}

export default CarModel