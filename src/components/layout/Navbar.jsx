import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'
import { getCurrentUser, logout } from '../../utils/authService'

function Navbar() {
  const [open, setOpen] = useState(false)
  const user = getCurrentUser()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Cars', path: '/supercars' },
    { name: 'Showroom', path: '/showroom' },
    { name: 'VR', path: '/vr' },
    { name: 'AI', path: '/ai-chat' },
    { name: 'Live', path: '/multiplayer' },
    { name: 'Garage', path: '/garage' },
    { name: 'Compare', path: '/compare' },
  ]

  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10">
            <Zap size={20} className="text-red-500" />
          </div>

          <div>
            <h1 className="text-xl font-black tracking-[0.35em] text-white">
              ALPHA
            </h1>

            <p className="text-[10px] uppercase tracking-[0.35em] text-white/45">
              Automotive Experience
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-5 text-xs uppercase tracking-[0.16em] text-white/60 xl:flex">
          {links.map((link) => (
            <Link key={link.name} to={link.path} className="transition hover:text-white">
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <button
              onClick={handleLogout}
              className="rounded-full border border-red-500/40 bg-red-500/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] text-red-400"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-full border border-red-500/40 bg-red-500/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] text-red-400"
            >
              Login
            </Link>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-full border border-white/10 p-3 text-white xl:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-black/95 xl:hidden">
          <div className="flex flex-col px-6 py-5">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-4 text-sm uppercase tracking-[0.2em] text-white/70"
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <button
                onClick={handleLogout}
                className="py-4 text-left text-sm uppercase tracking-[0.2em] text-red-400"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="py-4 text-sm uppercase tracking-[0.2em] text-red-400"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar