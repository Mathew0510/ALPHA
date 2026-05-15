export function recommendCar(preference) {
  const text = preference.toLowerCase()

  if (text.includes('speed') || text.includes('race') || text.includes('track')) {
    return {
      name: 'ALPHA X1 Track Edition',
      type: 'Hyper Performance',
      reason: 'You prefer extreme speed, sharp handling and maximum acceleration.',
      specs: '1080 HP • 372 km/h • 0–100 in 2.4s',
    }
  }

  if (text.includes('luxury') || text.includes('comfort') || text.includes('premium')) {
    return {
      name: 'ALPHA Royale GT',
      type: 'Luxury Grand Tourer',
      reason: 'You prefer comfort, premium interiors and smooth long-distance driving.',
      specs: '700 HP • 300 km/h • 710 km range',
    }
  }

  if (text.includes('electric') || text.includes('range') || text.includes('eco')) {
    return {
      name: 'ALPHA E-Vision',
      type: 'Electric Performance',
      reason: 'You prefer efficiency, silent driving and futuristic EV technology.',
      specs: '620 HP • 710 km range • 94% battery efficiency',
    }
  }

  return {
    name: 'ALPHA X1 Signature',
    type: 'Balanced Luxury Hypercar',
    reason: 'This is the best balanced recommendation for performance, luxury and style.',
    specs: '820 HP • 325 km/h • 0–100 in 3.1s',
  }
}