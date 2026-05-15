import { useEffect, useState } from 'react'

function Loader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1600)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="mx-auto mb-6 h-20 w-20 animate-spin rounded-full border border-red-500 border-t-transparent" />

        <h1 className="text-4xl font-black tracking-[0.4em] text-white">
          ALPHA
        </h1>

        <p className="mt-3 text-sm uppercase tracking-[0.5em] text-red-500">
          Loading Experience
        </p>
      </div>
    </div>
  )
}

export default Loader