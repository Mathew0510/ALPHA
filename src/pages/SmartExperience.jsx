import VoiceControl from '../components/voice/VoiceControl'
import CarRecommendation from '../components/ai/CarRecommendation'
import GyroscopePanel from '../components/voice/GyroscopePanel'

function SmartExperience() {
  return (
    <section id="smart" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              Smart Interaction
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Voice, AI and mobile interaction.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/50">
            Phase 7 adds futuristic controls that make ALPHA feel like a real
            premium automotive tech product.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <VoiceControl />
          <CarRecommendation />
          <GyroscopePanel />
        </div>
      </div>
    </section>
  )
}

export default SmartExperience