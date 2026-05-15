function RainMode() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 120 }).map((_, index) => (
        <span
          key={index}
          className="absolute top-[-10%] h-20 w-[1px] animate-[rain_0.7s_linear_infinite] bg-gradient-to-b from-white/0 via-white/60 to-white/0 opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1}s`,
            animationDuration: `${0.45 + Math.random() * 0.4}s`,
          }}
        />
      ))}
    </div>
  )
}

export default RainMode