import { useState } from 'react'
import { Box, Glasses, Move3D, Scan, View } from 'lucide-react'
import cars from '../../data/cars'
import XRCarViewer from './XRCarViewer'

function VRShowroom() {
  const [selectedCar, setSelectedCar] = useState(cars[0])

  return (
    <section id="vr" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              Real VR Experience
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Enter the ALPHA WebXR showroom.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/50">
            On supported browsers and VR devices, the Enter Real VR button opens
            a WebXR session. Desktop users can still rotate and inspect the car.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <XRCarViewer car={selectedCar} />

          <div className="space-y-5">
            <div className="glass-card rounded-[2rem] p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                  <Glasses size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-black uppercase">VR Car Select</h3>
                  <p className="text-sm text-white/45">Choose VR vehicle</p>
                </div>
              </div>

              <div className="max-h-[260px] space-y-3 overflow-y-auto pr-2">
                {cars.slice(0, 10).map((car) => (
                  <button
                    key={car.id}
                    onClick={() => setSelectedCar(car)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selectedCar.id === car.id
                        ? 'border-red-500 bg-red-500/10'
                        : 'border-white/10 bg-white/5 hover:border-white/30'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.25em] text-red-400">
                      {car.brand}
                    </p>
                    <p className="mt-1 font-black uppercase">{car.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-[2rem] p-6">
              <h3 className="text-xl font-black uppercase">VR Features</h3>

              <div className="mt-6 space-y-4">
                <Feature icon={<View />} title="360° Showroom" text="Panoramic car view" />
                <Feature icon={<Move3D />} title="Walkaround Mode" text="Move around vehicle" />
                <Feature icon={<Scan />} title="Inspect Details" text="Focus on parts" />
                <Feature icon={<Box />} title="WebXR Compatible" text="Real VR support" />
              </div>
            </div>

            <div className="rounded-[2rem] border border-red-500/20 bg-red-500/10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                Phase 9.6 Status
              </p>

              <h3 className="mt-3 text-2xl font-black uppercase">
                Real VR Button Active
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Feature({ icon, title, text }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-red-500">{icon}</div>
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-sm text-white/45">{text}</p>
      </div>
    </div>
  )
}

export default VRShowroom