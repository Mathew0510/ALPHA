import { useState } from 'react'
import CarViewer from '../components/showroom/CarViewer'
import RainMode from '../components/showroom/RainMode'
import DayNightToggle from '../components/showroom/DayNightToggle'

import {
  Palette,
  Rotate3D,
  ZoomIn,
  Sparkles,
  CloudRain,
  Moon,
} from 'lucide-react'

const colors = [
  { name: 'Alpha Red', value: '#dc2626' },
  { name: 'Obsidian Black', value: '#050505' },
  { name: 'Arctic Silver', value: '#d1d5db' },
  { name: 'Electric Blue', value: '#2563eb' },
  { name: 'Royal Gold', value: '#d4af37' },
]

function Showroom() {
  const [selectedColor, setSelectedColor] = useState('#dc2626')
  const [rainEnabled, setRainEnabled] = useState(false)
  const [isNight, setIsNight] = useState(true)

  return (
    <section
      id="showroom"
      className={`relative overflow-hidden px-6 py-28 transition-all duration-700 ${
        isNight
          ? 'bg-black text-white'
          : 'day-mode'
      }`}
    >
      {rainEnabled && <RainMode />}

      <div className="absolute right-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-red-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              3D Showroom
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Interactive cinematic environment.
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setRainEnabled(!rainEnabled)}
              className={`flex items-center gap-3 rounded-full border px-6 py-4 text-sm font-bold uppercase tracking-[0.25em] transition ${
                rainEnabled
                  ? 'border-red-500 bg-red-500 text-white'
                  : 'border-white/10 bg-white/5 hover:border-white/30'
              }`}
            >
              <CloudRain size={18} />
              Rain Mode
            </button>

            <DayNightToggle
              isNight={isNight}
              setIsNight={setIsNight}
            />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.8fr_1fr]">
          <div className="glass-card relative overflow-hidden rounded-[2.2rem] p-4">
            {isNight && (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />
            )}

            <CarViewer selectedColor={selectedColor} />
          </div>

          <div className="space-y-5">
            <div className="glass-card rounded-[2rem] p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                  <Palette size={22} />
                </div>

                <div>
                  <h3 className="text-xl font-black uppercase">
                    Color Studio
                  </h3>

                  <p className="text-sm text-white/40">
                    Exterior customization
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    title={color.name}
                    className={`h-12 rounded-full border transition ${
                      selectedColor === color.value
                        ? 'scale-110 border-white'
                        : 'border-white/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.value }}
                  />
                ))}
              </div>

              <p className="mt-5 text-sm text-white/45">
                Selected:
                <span className="ml-2 font-bold">
                  {
                    colors.find(
                      (color) => color.value === selectedColor
                    )?.name
                  }
                </span>
              </p>
            </div>

            <div className="glass-card rounded-[2rem] p-6">
              <h3 className="mb-5 text-xl font-black uppercase">
                Environment
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Rotate3D className="text-red-500" />

                  <div>
                    <p className="font-bold">3D Interaction</p>
                    <p className="text-sm text-white/45">
                      Rotate and inspect
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <ZoomIn className="text-red-500" />

                  <div>
                    <p className="font-bold">Zoom System</p>
                    <p className="text-sm text-white/45">
                      Cinematic close-up view
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Moon className="text-red-500" />

                  <div>
                    <p className="font-bold">Dynamic Lighting</p>
                    <p className="text-sm text-white/45">
                      Day & night environment
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Sparkles className="text-red-500" />

                  <div>
                    <p className="font-bold">Luxury Visuals</p>
                    <p className="text-sm text-white/45">
                      Cinematic atmosphere
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-red-500/20 bg-red-500/10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                Phase 06 Status
              </p>

              <h3 className="mt-3 text-2xl font-black uppercase">
                Environment System Active
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Showroom