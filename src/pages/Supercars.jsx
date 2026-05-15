import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import cars from '../data/cars'

function Supercars() {
  const [brand, setBrand] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  const brands = ['All', ...new Set(cars.map((car) => car.brand))]

  const filteredCars = useMemo(() => {
    let result = [...cars]

    if (brand !== 'All') {
      result = result.filter((car) => car.brand === brand)
    }

    if (search.trim()) {
      result = result.filter((car) =>
        car.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (sort === 'speed') {
      result.sort(
        (a, b) =>
          parseInt(b.topSpeed) - parseInt(a.topSpeed)
      )
    }

    if (sort === 'horsepower') {
      result.sort(
        (a, b) =>
          parseInt(b.horsepower) - parseInt(a.horsepower)
      )
    }

    return result
  }, [brand, search, sort])

  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <section className="px-6 pb-28 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
            Supercar Collection
          </p>

          <h1 className="mt-4 text-5xl font-black uppercase md:text-7xl">
            Explore Hypercars
          </h1>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_auto_auto]">
            <input
              type="text"
              placeholder="Search supercar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-2xl border border-white/10 bg-black/40 px-6 py-4 text-white outline-none"
            />

            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="rounded-2xl border border-white/10 bg-black px-6 py-4 text-white"
            >
              {brands.map((brand) => (
                <option key={brand}>{brand}</option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-2xl border border-white/10 bg-black px-6 py-4 text-white"
            >
              <option value="default">Default</option>
              <option value="speed">Top Speed</option>
              <option value="horsepower">Horsepower</option>
            </select>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCars.map((car) => (
              <Link
                key={car.id}
                to={`/supercars/${car.id}`}
                className="glass-card overflow-hidden rounded-[2rem] transition hover:-translate-y-2 hover:border-red-500/40"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-full w-full object-cover transition duration-700 hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                      {car.brand}
                    </p>

                    <h2 className="mt-2 text-3xl font-black uppercase">
                      {car.name}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 p-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                      Speed
                    </p>

                    <p className="mt-2 font-black">{car.topSpeed}</p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                      HP
                    </p>

                    <p className="mt-2 font-black">{car.horsepower}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default Supercars