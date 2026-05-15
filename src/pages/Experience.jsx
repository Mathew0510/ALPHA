import { useState } from 'react'
import DriveModes from '../components/dashboard/DriveModes'
import PerformanceStats from '../components/dashboard/PerformanceStats'

function Experience() {
  const [activeMode, setActiveMode] = useState('track')

  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              Performance System
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Cockpit intelligence built for speed.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/50">
            Switch between drive modes and watch the futuristic performance HUD
            update instantly.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1.85fr]">
          <DriveModes activeMode={activeMode} setActiveMode={setActiveMode} />
          <PerformanceStats activeMode={activeMode} />
        </div>
      </div>
    </section>
  )
}

export default Experience