import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows, Html } from '@react-three/drei'
import { XR, createXRStore } from '@react-three/xr'
import CarModel from './CarModel'
import ModelErrorBoundary from './ModelErrorBoundary'

function XRLoader() {
  return (
    <Html center>
      <div className="rounded-full border border-red-500/30 bg-black/70 px-5 py-3 text-sm font-bold uppercase tracking-[0.25em] text-red-400">
        Loading VR
      </div>
    </Html>
  )
}

function XRCarViewer({ car }) {
  const store = useMemo(() => createXRStore(), [])

  return (
    <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-black">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-red-400">
            Real WebXR Mode
          </p>
          <h3 className="mt-1 text-2xl font-black uppercase">{car.name}</h3>
        </div>

        <button
          onClick={() => store.enterVR()}
          className="rounded-full bg-red-600 px-7 py-4 text-sm font-black uppercase tracking-[0.25em] text-white hover:bg-red-700"
        >
          Enter Real VR
        </button>
      </div>

      <div className="h-[560px]">
        <Canvas camera={{ position: [4, 2.3, 5], fov: 45 }}>
          <XR store={store}>
            <ambientLight intensity={0.85} />
            <directionalLight position={[5, 5, 5]} intensity={2.6} />
            <pointLight position={[-5, 3, -5]} intensity={2} color="#dc2626" />

            <Suspense fallback={<XRLoader />}>
              <ModelErrorBoundary modelPath={car.model} color="#dc2626">
                <CarModel modelPath={car.model} color="#dc2626" />
              </ModelErrorBoundary>
            </Suspense>

            <ContactShadows
              position={[0, -0.45, 0]}
              opacity={0.6}
              scale={8}
              blur={2.5}
              far={4}
            />

            <Environment preset="night" />

            <OrbitControls
              enablePan={false}
              enableZoom={true}
              minDistance={4}
              maxDistance={8}
            />
          </XR>
        </Canvas>
      </div>
    </div>
  )
}

export default XRCarViewer