import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { getGarage, removeFromGarage } from '../utils/garageService'
import { getCurrentUser } from '../utils/authService'
import { Trash2 } from 'lucide-react'

function Garage() {
  const navigate = useNavigate()
  const [garage, setGarage] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadGarage = async () => {
    try {
      const user = getCurrentUser()

      if (!user) {
        navigate('/login')
        return
      }

      const data = await getGarage()
      setGarage(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async (carId) => {
    const data = await removeFromGarage(carId)
    setGarage(data)
  }

  useEffect(() => {
    loadGarage()
  }, [])

  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <section className="px-6 pb-28 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
            Saved Garage
          </p>

          <h1 className="mt-4 text-5xl font-black uppercase md:text-7xl">
            Your Dream Garage
          </h1>

          {loading ? (
            <p className="mt-10 text-white/50">Loading garage...</p>
          ) : garage?.cars?.length === 0 ? (
            <div className="glass-card mt-12 rounded-[2rem] p-8">
              <h2 className="text-3xl font-black uppercase">Garage Empty</h2>
              <p className="mt-4 text-white/50">
                Add cars from the supercar collection.
              </p>
              <Link
                to="/supercars"
                className="mt-6 inline-block rounded-full bg-red-600 px-7 py-4 text-sm font-black uppercase tracking-[0.25em] text-white"
              >
                Explore Cars
              </Link>
            </div>
          ) : (
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {garage.cars.map((car) => (
                <div
                  key={car.carId}
                  className="glass-card overflow-hidden rounded-[2rem]"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-60 w-full object-cover"
                  />

                  <div className="p-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                      {car.brand}
                    </p>

                    <h2 className="mt-2 text-2xl font-black uppercase">
                      {car.name}
                    </h2>

                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <Spec label="Speed" value={car.topSpeed} />
                      <Spec label="HP" value={car.horsepower} />
                    </div>

                    <button
                      onClick={() => handleRemove(car.carId)}
                      className="mt-6 flex w-full items-center justify-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-6 py-4 text-sm font-black uppercase tracking-[0.2em] text-red-400"
                    >
                      <Trash2 size={18} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}

function Spec({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.25em] text-white/40">
        {label}
      </p>
      <p className="mt-2 font-black">{value}</p>
    </div>
  )
}

export default Garage