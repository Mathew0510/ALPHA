import { useEffect, useState } from 'react'

function useGyroscope() {
  const [supported, setSupported] = useState(false)
  const [rotation, setRotation] = useState({ beta: 0, gamma: 0 })

  useEffect(() => {
    const handleOrientation = (event) => {
      setSupported(true)
      setRotation({
        beta: Math.round(event.beta || 0),
        gamma: Math.round(event.gamma || 0),
      })
    }

    window.addEventListener('deviceorientation', handleOrientation)

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [])

  return { supported, rotation }
}

export default useGyroscope