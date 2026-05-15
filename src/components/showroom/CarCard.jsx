function CarCard({ car, onSelect }) {
  return (
    <button
      onClick={() => onSelect(car)}
      className="glass-card overflow-hidden rounded-[2rem] text-left transition hover:-translate-y-2 hover:border-red-500/40"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="h-full w-full object-cover transition duration-700 hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="absolute bottom-5 left-5">
          <p className="text-sm uppercase tracking-[0.3em] text-red-400">
            {car.brand}
          </p>

          <h3 className="mt-2 text-2xl font-black uppercase">
            {car.name}
          </h3>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40">
              Top Speed
            </p>
            <p className="mt-1 font-bold">{car.topSpeed}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40">
              Horsepower
            </p>
            <p className="mt-1 font-bold">{car.horsepower}</p>
          </div>
        </div>
      </div>
    </button>
  )
}

export default CarCard