import { Mic, Radio } from 'lucide-react'
import useVoiceCommands from '../../hooks/useVoiceCommands'

function VoiceControl() {
  const { listening, lastCommand, startListening } = useVoiceCommands()

  const scrollToShowroom = () => {
    document.getElementById('showroom')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="glass-card rounded-[2rem] p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <Mic size={24} />
        </div>

        <div>
          <h3 className="text-xl font-black uppercase">Voice Control</h3>
          <p className="text-sm text-white/45">Try: “open showroom”</p>
        </div>
      </div>

      <button
        onClick={() =>
          startListening({
            onRain: () => alert('Rain command detected. Rain control is available in showroom.'),
            onNight: () => alert('Night command detected.'),
            onDay: () => alert('Day command detected.'),
            onShowroom: scrollToShowroom,
          })
        }
        className={`flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-black uppercase tracking-[0.25em] transition ${
          listening
            ? 'bg-red-600 text-white'
            : 'border border-white/10 bg-white/5 text-white hover:border-red-500'
        }`}
      >
        <Radio size={18} />
        {listening ? 'Listening...' : 'Start Voice'}
      </button>

      <p className="mt-5 text-sm text-white/45">
        Last command: <span className="text-white">{lastCommand}</span>
      </p>
    </div>
  )
}

export default VoiceControl