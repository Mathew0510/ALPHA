import { useMemo, useState } from 'react'
import cars from '../../data/cars'
import CarCard from './CarCard'
import CarModal from './CarModal'

function SupercarShowcase() {
  const [selectedBrand, setSelectedBrand] = useState('All')
  const [selectedCar, setSelectedCar] = useState(null)

  const brands = ['All', ...new Set(cars.map((car) => car.brand))]

  const filteredCars = useMemo(() => {
    if (selectedBrand === 'All') return cars
    return cars.filter((car) => car.brand === selectedBrand)
  }, [selectedBrand])

  return (
    <section id="supercars" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              Supercar Collection
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Explore the world’s most insane hypercars.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/50">
            Click any car to view specifications, details and engine sound.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-4">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.25em] transition ${
                selectedBrand === brand
                  ? 'bg-red-600 text-white'
                  : 'border border-white/10 bg-white/5 text-white/60 hover:border-red-500'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onSelect={setSelectedCar}
            />
          ))}
        </div>
      </div>

      <CarModal
        car={selectedCar}
        onClose={() => setSelectedCar(null)}
      />
    </section>
  )
}

export default SupercarShowcase