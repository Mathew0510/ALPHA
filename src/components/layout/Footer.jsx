function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-black px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-black tracking-[0.3em]">ALPHA</h2>
          <p className="mt-2 text-sm text-white/45">
            Luxury Automotive Experience — built for cinematic web interaction.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.25em] text-white/45">
          <span>React</span>
          <span>Three.js</span>
          <span>AI</span>
          <span>WebXR</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer