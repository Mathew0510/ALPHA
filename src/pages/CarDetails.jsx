import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import cars from '../data/cars'
import CarViewer from '../components/showroom/CarViewer'
import { addToGarage } from '../utils/garageService'
import { getCurrentUser } from '../utils/authService'
import { Heart, Volume2 } from 'lucide-react'

function CarDetails() {
  const { carId } = useParams()
  const car = cars.find((c) => c.id === Number(carId))

  if (!car) {
    return (
      <main className="alpha-gradient flex min-h-screen items-center justify-center text-white">
        Car not found
      </main>
    )
  }

  const playSound = () => {
    const audio = new Audio(car.sound)
    audio.volume = 0.7
    audio.play()
  }

  const handleAddToGarage = async () => {
    const user = getCurrentUser()

    if (!user) {
      alert('Login first to save this car.')
      return
    }

    await addToGarage(car)
    alert('Car added to your garage.')
  }

  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <section className="px-6 pb-24 pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[2.5rem] border border-white/10">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-[420px] w-full object-cover"
                />
              </div>

              <CarViewer modelPath={car.model} selectedColor="#dc2626" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-red-400">
                {car.brand}
              </p>

              <h1 className="mt-4 text-5xl font-black uppercase md:text-7xl">
                {car.name}
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/60">
                {car.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={playSound}
                  className="flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 text-sm font-black uppercase tracking-[0.25em] text-white"
                >
                  <Volume2 size={18} />
                  Start Engine
                </button>

                <button
                  onClick={handleAddToGarage}
                  className="flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-8 py-4 text-sm font-black uppercase tracking-[0.25em] text-red-400"
                >
                  <Heart size={18} />
                  Save Garage
                </button>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                <Spec label="Top Speed" value={car.topSpeed} />
                <Spec label="Horsepower" value={car.horsepower} />
                <Spec label="Torque" value={car.torque} />
                <Spec label="0-100" value={car.acceleration} />
                <Spec label="Engine" value={car.engine} />
                <Spec label="Price" value={car.price} />
              </div>

              <Link
                to="/supercars"
                className="mt-8 inline-block text-sm font-bold uppercase tracking-[0.25em] text-red-400"
              >
                Back to Supercars
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function Spec({ label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <p className="text-xs uppercase tracking-[0.25em] text-white/40">
        {label}
      </p>

      <h3 className="mt-3 text-2xl font-black">
        {value}
      </h3>
    </div>
  )
}

export default CarDetails