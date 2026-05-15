import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

function About() {
  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <section className="px-6 pb-28 pt-36">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
            About Project
          </p>

          <h1 className="mt-4 text-5xl font-black uppercase md:text-7xl">
            ALPHA
          </h1>

          <p className="mt-10 text-lg leading-9 text-white/60">
            ALPHA is a cinematic luxury automotive experience platform built
            using React, Three.js, React Three Fiber and WebXR technologies.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Card
              title="Tech Stack"
              text="React • Tailwind • React Three Fiber • Drei • WebXR • React Router"
            />

            <Card
              title="Features"
              text="3D showroom, AI recommendation, VR mode, multiplayer showroom and cinematic UI."
            />

            <Card
              title="Purpose"
              text="Built as a premium portfolio project and futuristic automotive web experience."
            />

            <Card
              title="Developer"
              text="Designed and developed by Maran."
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function Card({ title, text }) {
  return (
    <div className="glass-card rounded-[2rem] p-6">
      <h2 className="text-2xl font-black uppercase">{title}</h2>

      <p className="mt-5 leading-8 text-white/55">
        {text}
      </p>
    </div>
  )
}

export default About