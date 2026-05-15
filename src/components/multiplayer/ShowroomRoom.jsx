import { RadioTower, Shield, Wifi } from 'lucide-react'
import LiveUsers from './LiveUsers'
import ChatPanel from './ChatPanel'

function ShowroomRoom() {
  return (
    <section id="multiplayer" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              Multiplayer Showroom
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">
              Shared luxury showroom experience.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/50">
            This phase creates a multiplayer-style showroom interface. Later,
            Socket.io will make this real-time with live rooms.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1.8fr]">
          <div className="space-y-5">
            <LiveUsers />

            <div className="glass-card rounded-[2rem] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                Room Status
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Wifi className="text-red-500" />
                  <div>
                    <p className="font-bold">Room ID</p>
                    <p className="text-sm text-white/45">ALPHA-X1-LIVE</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <RadioTower className="text-red-500" />
                  <div>
                    <p className="font-bold">Sync Mode</p>
                    <p className="text-sm text-white/45">Preview simulation active</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Shield className="text-red-500" />
                  <div>
                    <p className="font-bold">Access</p>
                    <p className="text-sm text-white/45">Private client showroom</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ChatPanel />
        </div>
      </div>
    </section>
  )
}

export default ShowroomRoom