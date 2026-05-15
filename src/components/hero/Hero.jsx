import { motion } from 'framer-motion'
import { Gauge, Play, Sparkles, Volume2 } from 'lucide-react'

function Hero() {
  const startEngine = () => {
    const audio = new Audio('/sounds/engine-start.mp3')
    audio.volume = 0.6
    audio.play().catch(() => {
      alert('Engine sound file not added yet. Add engine-start.mp3 inside public/sounds/')
    })
  }

  return (
    <section
      id="home"
      className="hero-grid relative flex min-h-screen items-center overflow-hidden px-6 pt-28"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
      <div className="absolute right-[-12%] top-16 h-[560px] w-[560px] rounded-full bg-red-700/20 blur-[130px]" />
      <div className="absolute bottom-[-25%] left-[-15%] h-[600px] w-[600px] rounded-full bg-white/10 blur-[140px]" />

      <motion.div
        animate={{ opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="fog-layer absolute bottom-16 left-0 h-60 w-full"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-5 text-sm font-bold uppercase tracking-[0.5em] text-red-500"
          >
            Project 3 / Cinematic Build
          </motion.p>

          <motion.h1
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="max-w-4xl text-5xl font-black uppercase leading-tight tracking-tight md:text-7xl"
          >
            ALPHA
            <span className="block text-glow text-red-600">
              Luxury Motion
            </span>
            Experience
          </motion.h1>

          <motion.p
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-7 max-w-xl text-lg leading-8 text-white/60"
          >
            A futuristic automotive showroom built with cinematic visuals,
            premium UI, AI intelligence, realistic effects and immersive
            interaction.
          </motion.p>

          <motion.div
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <button
              onClick={startEngine}
              className="group flex items-center justify-center gap-3 rounded-full bg-red-600 px-8 py-4 text-sm font-black uppercase tracking-[0.25em] text-white transition hover:bg-red-700"
            >
              <Play size={18} className="fill-white" />
              Start Engine
            </button>

            <a
              href="#features"
              className="flex items-center justify-center gap-3 rounded-full border border-white/15 px-8 py-4 text-sm font-black uppercase tracking-[0.25em] text-white/80 transition hover:border-white hover:text-white"
            >
              <Sparkles size={18} />
              Explore
            </a>
          </motion.div>

          <motion.div
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4"
          >
            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-black">980</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/40">
                HP
              </p>
            </div>

            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-black">2.7s</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/40">
                0-100
              </p>
            </div>

            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-black">360</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/40">
                KM/H
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ scale: 0.85, opacity: 0, x: 80 }}
          animate={{ scale: 1, opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.3 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="car-shadow glass-card relative overflow-hidden rounded-[2.2rem] p-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-black to-red-950/50">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_38%)]" />

              <div className="absolute left-1/2 top-[48%] h-36 w-[78%] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-zinc-700 via-zinc-950 to-black shadow-2xl" />
              <div className="absolute left-1/2 top-[39%] h-24 w-[45%] -translate-x-1/2 rounded-t-[100px] bg-gradient-to-b from-white/20 via-zinc-900 to-black" />

              <div className="absolute left-[18%] top-[55%] h-5 w-32 rounded-full headlight-left blur-sm" />
              <div className="absolute right-[18%] top-[55%] h-5 w-32 rounded-full headlight-right blur-sm" />

              <div className="absolute bottom-[25%] left-[17%] h-20 w-20 rounded-full border-[10px] border-zinc-800 bg-black shadow-inner" />
              <div className="absolute bottom-[25%] right-[17%] h-20 w-20 rounded-full border-[10px] border-zinc-800 bg-black shadow-inner" />

              <div className="absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-black via-black/80 to-transparent" />

              <div className="absolute left-6 top-6 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-red-400">
                Concept Vehicle
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <h2 className="text-3xl font-black uppercase">ALPHA X1</h2>
                  <p className="mt-1 text-sm text-white/45">
                    Electric Hyper GT
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="rounded-full border border-white/10 bg-white/5 p-3">
                    <Gauge size={20} />
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 p-3">
                    <Volume2 size={20} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -bottom-10 left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-full bg-red-600/30 blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero