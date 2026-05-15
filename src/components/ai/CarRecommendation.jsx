import { useState } from 'react'
import { Bot, Sparkles } from 'lucide-react'
import { recommendCar } from '../../utils/aiLogic'

function CarRecommendation() {
  const [preference, setPreference] = useState('')
  const [result, setResult] = useState(null)

  const handleRecommend = () => {
    setResult(recommendCar(preference))
  }

  return (
    <div className="glass-card rounded-[2rem] p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <Bot size={24} />
        </div>

        <div>
          <h3 className="text-xl font-black uppercase">AI Recommendation</h3>
          <p className="text-sm text-white/45">Find your perfect ALPHA car</p>
        </div>
      </div>

      <textarea
        value={preference}
        onChange={(e) => setPreference(e.target.value)}
        placeholder="Example: I want luxury, comfort and long range..."
        className="min-h-28 w-full resize-none rounded-3xl border border-white/10 bg-black/40 p-5 text-white outline-none placeholder:text-white/30 focus:border-red-500"
      />

      <button
        onClick={handleRecommend}
        className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-[0.25em] text-white transition hover:bg-red-700"
      >
        <Sparkles size={18} />
        Recommend
      </button>

      {result && (
        <div className="mt-5 rounded-3xl border border-red-500/20 bg-red-500/10 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-red-400">
            Recommended
          </p>
          <h4 className="mt-3 text-2xl font-black uppercase">{result.name}</h4>
          <p className="mt-1 text-white/50">{result.type}</p>
          <p className="mt-4 leading-7 text-white/65">{result.reason}</p>
          <p className="mt-4 font-bold text-white">{result.specs}</p>
        </div>
      )}
    </div>
  )
}

export default CarRecommendation