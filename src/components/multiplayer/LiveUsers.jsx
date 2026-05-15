import { Users } from 'lucide-react'

const users = [
  { name: 'Maran', status: 'Viewing ALPHA X1' },
  { name: 'Client A', status: 'Customizing color' },
  { name: 'Visitor 02', status: 'Inspecting cockpit' },
]

function LiveUsers() {
  return (
    <div className="glass-card rounded-[2rem] p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <Users size={24} />
        </div>

        <div>
          <h3 className="text-xl font-black uppercase">Live Users</h3>
          <p className="text-sm text-white/45">Multiplayer showroom presence</p>
        </div>
      </div>

      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.name}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div>
              <p className="font-bold">{user.name}</p>
              <p className="text-sm text-white/40">{user.status}</p>
            </div>

            <span className="h-3 w-3 rounded-full bg-green-500" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default LiveUsers