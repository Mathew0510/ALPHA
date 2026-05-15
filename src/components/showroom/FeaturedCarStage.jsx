import { useState } from 'react'
import cars from '../../data/cars'
import CarViewer from './CarViewer'
import { Heart, Play, Rotate3D, Scale3D } from 'lucide-react'

function FeaturedCarStage() {
  const [selectedCar, setSelectedCar] = useState(cars[0])
  const [selectedColor, setSelectedColor] = useState('#dc2626')
  const [favorites, setFavorites] = useState([])

  const colors = ['#dc2626', '#050505', '#d1d5db', '#2563eb', '#d4af37']

  const playSound = () => {
    const audio = new Audio(selectedCar.sound)
    audio.volume = 0.7
    audio.play().catch(() => {
      alert('Sound file missing. Add audio inside public/sounds/cars/')
    })
  }

  const toggleFavorite = () => {
    setFavorites((prev) =>
      prev.includes(selectedCar.id)
        ? prev.filter((id) => id !== selectedCar.id)
        : [...prev, selectedCar.id]
    )
  }

  return (
    <section id="featured-3d" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              3D Model Stage
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Switch supercars in the cinematic 3D stage.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/50">
            Select a supercar, rotate the 3D model, change color and start the
            engine sound.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.8fr_1fr]">
          <div className="glass-card rounded-[2.3rem] p-4">
            <CarViewer
              selectedColor={selectedColor}
              modelPath={selectedCar.model}
            />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                  {selectedCar.brand}
                </p>
                <h3 className="mt-2 text-3xl font-black uppercase">
                  {selectedCar.name}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={playSound}
                  className="flex items-center gap-3 rounded-full bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-[0.2em] text-white hover:bg-red-700"
                >
                  <Play size={17} />
                  Engine
                </button>

                <button
                  onClick={toggleFavorite}
                  className={`flex items-center gap-3 rounded-full border px-6 py-4 text-sm font-black uppercase tracking-[0.2em] ${
                    favorites.includes(selectedCar.id)
                      ? 'border-red-500 bg-red-500/20 text-red-400'
                      : 'border-white/10 bg-white/5 text-white'
                  }`}
                >
                  <Heart size={17} />
                  Favorite
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="glass-card rounded-[2rem] p-6">
              <h3 className="text-xl font-black uppercase">Select Car</h3>

              <div className="mt-5 max-h-[310px] space-y-3 overflow-y-auto pr-2">
                {cars.map((car) => (
                  <button
                    key={car.id}
                    onClick={() => setSelectedCar(car)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selectedCar.id === car.id
                        ? 'border-red-500 bg-red-500/10'
                        : 'border-white/10 bg-white/5 hover:border-white/30'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.25em] text-red-400">
                      {car.brand}
                    </p>
                    <p className="mt-1 font-black uppercase">{car.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-[2rem] p-6">
              <h3 className="text-xl font-black uppercase">Paint Studio</h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-12 w-12 rounded-full border transition ${
                      selectedColor === color
                        ? 'scale-110 border-white'
                        : 'border-white/20'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-card rounded-[1.5rem] p-5">
                <Rotate3D className="text-red-500" />
                <p className="mt-3 font-black">Drag Rotate</p>
                <p className="text-sm text-white/45">Inspect every angle</p>
              </div>

              <div className="glass-card rounded-[1.5rem] p-5">
                <Scale3D className="text-red-500" />
                <p className="mt-3 font-black">GLB Ready</p>
                <p className="text-sm text-white/45">Supports real models</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedCarStage