import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { register } from '../utils/authService'

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      await register(formData)
      navigate('/garage')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <section className="flex min-h-screen items-center justify-center px-6 pt-28">
        <form
          onSubmit={handleSubmit}
          className="glass-card w-full max-w-md rounded-[2rem] p-8"
        >
          <p className="text-sm font-bold uppercase tracking-[0.4em] text-red-500">
            Create Account
          </p>

          <h1 className="mt-4 text-4xl font-black uppercase">Register</h1>

          {error && (
            <p className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
              {error}
            </p>
          )}

          <div className="mt-8 space-y-5">
            <input
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none focus:border-red-500"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none focus:border-red-500"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none focus:border-red-500"
              required
            />
          </div>

          <button className="mt-8 w-full rounded-full bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-[0.25em] text-white">
            Register
          </button>

          <p className="mt-6 text-center text-white/50">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-red-400">
              Login
            </Link>
          </p>
        </form>
      </section>

      <Footer />
    </main>
  )
}

export default Register