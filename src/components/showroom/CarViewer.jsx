import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  Environment,
  OrbitControls,
  ContactShadows,
  Float,
  Html,
} from '@react-three/drei'
import CarModel from './CarModel'
import ModelErrorBoundary from './ModelErrorBoundary'

function Loader3D() {
  return (
    <Html center>
      <div className="rounded-full border border-red-500/30 bg-black/70 px-5 py-3 text-sm font-bold uppercase tracking-[0.25em] text-red-400">
        Loading 3D
      </div>
    </Html>
  )
}

function CarViewer({ selectedColor = '#dc2626', modelPath = '' }) {
  return (
    <div className="h-[520px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-black">
      <Canvas camera={{ position: [4, 2.3, 5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={2.5} />
        <pointLight position={[-5, 3, -5]} intensity={2} color="#dc2626" />

        <Suspense fallback={<Loader3D />}>
          <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.25}>
            <ModelErrorBoundary modelPath={modelPath} color={selectedColor}>
              <CarModel color={selectedColor} modelPath={modelPath} />
            </ModelErrorBoundary>
          </Float>
        </Suspense>

        <ContactShadows
          position={[0, -0.45, 0]}
          opacity={0.6}
          scale={8}
          blur={2.5}
          far={4}
        />

        <Environment preset="city" />

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={4}
          maxDistance={8}
        />
      </Canvas>
    </div>
  )
}

export default CarViewer