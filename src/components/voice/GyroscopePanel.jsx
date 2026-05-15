import { Smartphone } from 'lucide-react'
import useGyroscope from '../../hooks/useGyroscope'

function GyroscopePanel() {
  const { supported, rotation } = useGyroscope()

  return (
    <div className="glass-card rounded-[2rem] p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <Smartphone size={24} />
        </div>

        <div>
          <h3 className="text-xl font-black uppercase">Mobile Gyroscope</h3>
          <p className="text-sm text-white/45">Tilt-based interaction demo</p>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm uppercase tracking-[0.25em] text-white/40">
          Status
        </p>
        <h4 className="mt-3 text-2xl font-black">
          {supported ? 'Sensor Active' : 'Open on mobile device'}
        </h4>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-black/30 p-4">
            <p className="text-sm text-white/40">Beta</p>
            <p className="text-3xl font-black">{rotation.beta}°</p>
          </div>

          <div className="rounded-2xl bg-black/30 p-4">
            <p className="text-sm text-white/40">Gamma</p>
            <p className="text-3xl font-black">{rotation.gamma}°</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GyroscopePanel