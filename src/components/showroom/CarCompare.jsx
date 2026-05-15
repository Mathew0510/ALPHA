import { useState } from 'react'
import cars from '../../data/cars'
import { GitCompare, X } from 'lucide-react'

function CarCompare() {
  const [firstCar, setFirstCar] = useState(cars[0])
  const [secondCar, setSecondCar] = useState(cars[1])

  return (
    <section id="compare" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              Compare Mode
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Compare two beasts side by side.
            </h2>
          </div>

          <GitCompare className="text-red-500" size={44} />
        </div>

        <div className="mb-8 grid gap-5 md:grid-cols-2">
          <CarSelector label="Car One" value={firstCar.id} onChange={setFirstCar} />
          <CarSelector label="Car Two" value={secondCar.id} onChange={setSecondCar} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <CompareCard car={firstCar} />
          <CompareCard car={secondCar} />
        </div>
      </div>
    </section>
  )
}

function CarSelector({ label, value, onChange }) {
  return (
    <div className="glass-card rounded-[2rem] p-6">
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-red-400">
        {label}
      </p>

      <select
        value={value}
        onChange={(e) =>
          onChange(cars.find((car) => car.id === Number(e.target.value)))
        }
        className="w-full rounded-2xl border border-white/10 bg-black p-4 text-white outline-none"
      >
        {cars.map((car) => (
          <option key={car.id} value={car.id}>
            {car.brand} {car.name}
          </option>
        ))}
      </select>
    </div>
  )
}

function CompareCard({ car }) {
  return (
    <div className="glass-card overflow-hidden rounded-[2.3rem]">
      <div className="relative h-72">
        <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <p className="text-sm uppercase tracking-[0.3em] text-red-400">
            {car.brand}
          </p>
          <h3 className="mt-2 text-3xl font-black uppercase">{car.name}</h3>
        </div>
      </div>

      <div className="grid gap-4 p-6 sm:grid-cols-2">
        <Spec label="Top Speed" value={car.topSpeed} />
        <Spec label="Horsepower" value={car.horsepower} />
        <Spec label="Torque" value={car.torque} />
        <Spec label="0-100" value={car.acceleration} />
        <Spec label="Engine" value={car.engine} />
        <Spec label="Price" value={car.price} />
      </div>
    </div>
  )
}

function Spec({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.25em] text-white/40">{label}</p>
      <p className="mt-2 font-black">{value}</p>
    </div>
  )
}

export default CarCompare