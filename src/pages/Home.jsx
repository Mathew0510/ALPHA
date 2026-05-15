import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/hero/Hero'
import Showroom from './Showroom'
import Experience from './Experience'
import SmartExperience from './SmartExperience'
import ShowroomRoom from '../components/multiplayer/ShowroomRoom'
import VRShowroom from '../components/showroom/VRShowroom'
import SupercarShowcase from '../components/showroom/SupercarShowcase'
import FeaturedCarStage from '../components/showroom/FeaturedCarStage'
import CarCompare from '../components/showroom/CarCompare'
import Loader from '../components/motion/Loader'
import FinalPolish from '../components/motion/FinalPolish'
import { Cpu, Gauge, Mic, CloudRain, Users, ScanEye } from 'lucide-react'

const features = [
  {
    icon: Gauge,
    title: 'Performance HUD',
    text: 'Speed, horsepower, torque and intelligent drive-mode interface.',
  },
  {
    icon: CloudRain,
    title: 'Realistic Rain Mode',
    text: 'Cinematic rain, reflections, lighting and night atmosphere.',
  },
  {
    icon: Mic,
    title: 'Voice Controlled UI',
    text: 'Control showroom actions using futuristic voice commands.',
  },
  {
    icon: Cpu,
    title: 'AI Recommendation',
    text: 'AI suggests the perfect luxury car based on user preference.',
  },
  {
    icon: Users,
    title: 'Multiplayer Showroom',
    text: 'Live shared showroom experience with real-time users.',
  },
  {
    icon: ScanEye,
    title: 'VR Experience',
    text: 'WebXR-based immersive 360° supercar walkthrough.',
  },
]

function Home() {
  return (
    <main className="alpha-gradient min-h-screen">
      <Loader />
      <Navbar />
      <Hero />
      <Showroom />
      <SupercarShowcase />
      <FeaturedCarStage />
      <Experience />
      <SmartExperience />
      <ShowroomRoom />
      <VRShowroom />
      <CarCompare />

      <section id="vision" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
            Vision
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
            Not just a website. A cinematic automotive product experience.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/55">
            ALPHA combines premium frontend engineering, 3D interaction,
            performance HUD, AI features, immersive effects, multiplayer
            showroom, real VR support and Instagram-worthy visuals.
          </p>
        </div>
      </section>

      <section id="features" className="px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
                Features
              </p>
              <h2 className="mt-4 text-4xl font-black uppercase md:text-5xl">
                Built to look expensive
              </h2>
            </div>

            <p className="max-w-md text-white/50">
              These modules were developed step by step across all ALPHA phases.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="glass-card rounded-[1.5rem] p-6 transition hover:-translate-y-2 hover:border-red-500/40"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-xl font-black uppercase">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-white/50">
                    {feature.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <FinalPolish />
      <Footer />
    </main>
  )
}

export default Home