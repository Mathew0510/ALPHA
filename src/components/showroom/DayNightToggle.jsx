import { Moon, Sun } from 'lucide-react'

function DayNightToggle({ isNight, setIsNight }) {
  return (
    <div className="glass-card flex items-center gap-4 rounded-full p-2">
      <button
        onClick={() => setIsNight(false)}
        className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.25em] transition ${
          !isNight
            ? 'bg-white text-black'
            : 'text-white/60 hover:text-white'
        }`}
      >
        <Sun size={18} />
        Day
      </button>

      <button
        onClick={() => setIsNight(true)}
        className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.25em] transition ${
          isNight
            ? 'bg-red-600 text-white'
            : 'text-white/60 hover:text-white'
        }`}
      >
        <Moon size={18} />
        Night
      </button>
    </div>
  )
}

export default DayNightToggle