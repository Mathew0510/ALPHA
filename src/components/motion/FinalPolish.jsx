import { Camera, Clapperboard, Rocket, Share2 } from 'lucide-react'

const items = [
  {
    icon: Camera,
    title: 'Instagram Ready',
    text: 'Designed with cinematic sections perfect for reels and UI showcases.',
  },
  {
    icon: Clapperboard,
    title: 'Cinematic Flow',
    text: 'Hero, 3D stage, supercar cards, VR mode and compare sections.',
  },
  {
    icon: Rocket,
    title: 'Portfolio Power',
    text: 'Shows frontend, 3D, AI, WebXR and advanced UI engineering.',
  },
  {
    icon: Share2,
    title: 'Client Demo',
    text: 'Can be pitched as a luxury showroom template for premium businesses.',
  },
]

function FinalPolish() {
  return (
    <section id="launch" className="px-6 py-28">
      <div className="mx-auto max-w-7xl rounded-[3rem] border border-red-500/20 bg-red-500/10 p-8 md:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-400">
          Final Polish
        </p>

        <h2 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
          ALPHA is now ready for cinematic content.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon

            return (
              <div key={item.title} className="rounded-[2rem] border border-white/10 bg-black/30 p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-black uppercase">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/50">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FinalPolish