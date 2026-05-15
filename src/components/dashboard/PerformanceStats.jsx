import { Activity, BatteryCharging, Gauge, Zap } from 'lucide-react'

const statsData = {
  eco: {
    speed: 260,
    hp: 620,
    torque: 760,
    battery: 94,
    acceleration: '3.9s',
    range: 710,
    label: 'Efficiency Priority',
  },
  sport: {
    speed: 325,
    hp: 820,
    torque: 980,
    battery: 88,
    acceleration: '3.1s',
    range: 560,
    label: 'Dynamic Street Performance',
  },
  track: {
    speed: 372,
    hp: 1080,
    torque: 1240,
    battery: 76,
    acceleration: '2.4s',
    range: 410,
    label: 'Maximum Attack Mode',
  },
  stealth: {
    speed: 300,
    hp: 700,
    torque: 860,
    battery: 91,
    acceleration: '3.5s',
    range: 640,
    label: 'Silent Luxury Control',
  },
}

function StatBox({ children, label, value, suffix }) {
  return (
    <div className="glass-card rounded-[1.5rem] p-5">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
        {children}
      </div>

      <p className="text-sm uppercase tracking-[0.25em] text-white/40">
        {label}
      </p>

      <h3 className="mt-3 text-4xl font-black">
        {value}
        <span className="ml-1 text-lg text-red-500">{suffix}</span>
      </h3>
    </div>
  )
}

function PerformanceStats({ activeMode = 'track' }) {
  const stats = statsData[activeMode] || statsData.track

  return (
    <div className="space-y-6">
      <div className="glass-card relative overflow-hidden rounded-[2rem] p-6">
        <div className="absolute right-[-20%] top-[-40%] h-72 w-72 rounded-full bg-red-600/20 blur-[90px]" />

        <div className="relative z-10">
          <p className="text-sm font-bold uppercase tracking-[0.4em] text-red-500">
            Performance HUD
          </p>

          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl font-black uppercase md:text-5xl">
                ALPHA X1
              </h2>
              <p className="mt-2 text-white/45">{stats.label}</p>
            </div>

            <div className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-bold uppercase tracking-[0.25em] text-red-400">
              {activeMode.toUpperCase()} MODE
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StatBox label="Top Speed" value={stats.speed} suffix="km/h">
              <Gauge size={24} />
            </StatBox>

            <StatBox label="Horsepower" value={stats.hp} suffix="hp">
              <Zap size={24} />
            </StatBox>

            <StatBox label="Torque" value={stats.torque} suffix="Nm">
              <Activity size={24} />
            </StatBox>

            <StatBox label="Battery" value={stats.battery} suffix="%">
              <BatteryCharging size={24} />
            </StatBox>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-card rounded-[2rem] p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            Acceleration
          </p>

          <h3 className="mt-4 text-6xl font-black">
            {stats.acceleration}
          </h3>

          <p className="mt-3 text-white/45">
            0–100 km/h launch timing
          </p>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[78%] rounded-full bg-red-600" />
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            Estimated Range
          </p>

          <h3 className="mt-4 text-6xl font-black">
            {stats.range}
            <span className="text-2xl text-red-500">km</span>
          </h3>

          <p className="mt-3 text-white/45">
            Intelligent energy prediction
          </p>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[70%] rounded-full bg-white" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerformanceStats