import {
  Gauge,
  Timer,
  Zap,
  DollarSign,
  Fuel,
  Volume2,
  X,
} from 'lucide-react'

function CarModal({ car, onClose }) {
  if (!car) return null

  const playSound = () => {
    const audio = new Audio(car.sound)
    audio.volume = 0.7
    audio.play()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6 backdrop-blur-xl">
      <div className="glass-card relative max-h-[90vh] w-full max-w-6xl overflow-auto rounded-[2.5rem]">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 z-20 rounded-full border border-white/10 bg-black/40 p-3 text-white"
        >
          <X size={20} />
        </button>

        <div className="grid lg:grid-cols-2">
          <div className="relative h-[500px] overflow-hidden">
            <img
              src={car.image}
              alt={car.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8">
              <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                {car.brand}
              </p>

              <h2 className="mt-3 text-5xl font-black uppercase">
                {car.name}
              </h2>
            </div>
          </div>

          <div className="p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                  Hypercar Specs
                </p>

                <h3 className="mt-3 text-3xl font-black uppercase">
                  {car.name}
                </h3>
              </div>

              <button
                onClick={playSound}
                className="flex items-center gap-3 rounded-full bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-[0.25em] text-white transition hover:bg-red-700"
              >
                <Volume2 size={18} />
                Start Engine
              </button>
            </div>

            <p className="leading-8 text-white/60">
              {car.description}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <SpecCard
                icon={<Gauge />}
                label="Top Speed"
                value={car.topSpeed}
              />

              <SpecCard
                icon={<Zap />}
                label="Horsepower"
                value={car.horsepower}
              />

              <SpecCard
                icon={<Fuel />}
                label="Engine"
                value={car.engine}
              />

              <SpecCard
                icon={<Timer />}
                label="0-100"
                value={car.acceleration}
              />

              <SpecCard
                icon={<Gauge />}
                label="Torque"
                value={car.torque}
              />

              <SpecCard
                icon={<DollarSign />}
                label="Price"
                value={car.price}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SpecCard({ icon, label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
        {icon}
      </div>

      <p className="text-sm uppercase tracking-[0.25em] text-white/40">
        {label}
      </p>

      <h4 className="mt-2 text-xl font-black">
        {value}
      </h4>
    </div>
  )
}

export default CarModal