import { BatteryCharging, Flame, Gauge, ShieldCheck } from 'lucide-react'

const driveModes = [
  {
    id: 'eco',
    name: 'Eco',
    description: 'Maximum range with smooth power delivery',
    Icon: BatteryCharging,
  },
  {
    id: 'sport',
    name: 'Sport',
    description: 'Balanced performance for street driving',
    Icon: Gauge,
  },
  {
    id: 'track',
    name: 'Track',
    description: 'Full power unleashed for maximum attack',
    Icon: Flame,
  },
  {
    id: 'stealth',
    name: 'Stealth',
    description: 'Silent luxury mode with controlled aggression',
    Icon: ShieldCheck,
  },
]

function DriveModes({ activeMode, setActiveMode }) {
  return (
    <div className="glass-card rounded-[2rem] p-6">
      <p className="text-sm font-bold uppercase tracking-[0.4em] text-red-500">
        Drive Modes
      </p>

      <h3 className="mt-3 text-2xl font-black uppercase">
        Select Mode
      </h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {driveModes.map((mode) => {
          const Icon = mode.Icon
          const isActive = activeMode === mode.id

          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`rounded-3xl border p-5 text-left transition ${
                isActive
                  ? 'border-red-500 bg-red-500/10'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/30'
              }`}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                <Icon size={24} />
              </div>

              <h4 className="text-xl font-black uppercase">
                {mode.name}
              </h4>

              <p className="mt-2 text-sm leading-6 text-white/45">
                {mode.description}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DriveModes