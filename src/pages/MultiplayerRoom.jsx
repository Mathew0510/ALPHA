import { useEffect, useState } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import socket from '../utils/socket'
import cars from '../data/cars'
import { Send, Users } from 'lucide-react'

function MultiplayerRoom() {
  const [username, setUsername] = useState('Guest')
  const [joined, setJoined] = useState(false)
  const [roomId] = useState('ALPHA-X1-LIVE')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [activeCar, setActiveCar] = useState(cars[0].name)

  const joinRoom = () => {
    socket.connect()
    socket.emit('join-room', { roomId, username })
    setJoined(true)
  }

  const sendMessage = () => {
    if (!message.trim()) return

    socket.emit('send-message', {
      roomId,
      username,
      message,
    })

    setMessage('')
  }

  const changeCar = (carName) => {
    setActiveCar(carName)

    socket.emit('change-car', {
      roomId,
      carName,
    })
  }

  useEffect(() => {
    socket.on('user-joined', (data) => {
      setMessages((prev) => [
        ...prev,
        { username: 'System', message: data.message },
      ])
    })

    socket.on('receive-message', (data) => {
      setMessages((prev) => [...prev, data])
    })

    socket.on('car-changed', (data) => {
      setActiveCar(data.carName)
    })

    return () => {
      socket.off('user-joined')
      socket.off('receive-message')
      socket.off('car-changed')
    }
  }, [])

  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <section className="px-6 pb-28 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
            Real Multiplayer
          </p>

          <h1 className="mt-4 text-5xl font-black uppercase md:text-7xl">
            Live Showroom
          </h1>

          {!joined ? (
            <div className="glass-card mt-12 max-w-xl rounded-[2rem] p-8">
              <h2 className="text-3xl font-black uppercase">Join Room</h2>

              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
                className="mt-6 w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none focus:border-red-500"
              />

              <button
                onClick={joinRoom}
                className="mt-6 w-full rounded-full bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-[0.25em] text-white"
              >
                Enter Showroom
              </button>
            </div>
          ) : (
            <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.5fr]">
              <div className="space-y-6">
                <div className="glass-card rounded-[2rem] p-6">
                  <div className="flex items-center gap-3">
                    <Users className="text-red-500" />
                    <h2 className="text-2xl font-black uppercase">
                      Room: {roomId}
                    </h2>
                  </div>

                  <p className="mt-4 text-white/50">
                    Active Car:{' '}
                    <span className="font-bold text-white">{activeCar}</span>
                  </p>
                </div>

                <div className="glass-card rounded-[2rem] p-6">
                  <h3 className="text-xl font-black uppercase">Change Car</h3>

                  <div className="mt-5 max-h-[360px] space-y-3 overflow-y-auto">
                    {cars.slice(0, 10).map((car) => (
                      <button
                        key={car.id}
                        onClick={() => changeCar(car.name)}
                        className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-left hover:border-red-500"
                      >
                        <p className="text-xs uppercase tracking-[0.25em] text-red-400">
                          {car.brand}
                        </p>
                        <p className="mt-1 font-black">{car.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-[2rem] p-6">
                <h2 className="text-2xl font-black uppercase">Live Chat</h2>

                <div className="mt-5 h-[480px] space-y-3 overflow-y-auto rounded-3xl border border-white/10 bg-black/30 p-4">
                  {messages.map((msg, index) => (
                    <div key={index} className="rounded-2xl bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.25em] text-red-400">
                        {msg.username}
                      </p>
                      <p className="mt-2 text-white/70">{msg.message}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex gap-3">
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type message..."
                    className="flex-1 rounded-full border border-white/10 bg-black/40 px-6 py-4 text-white outline-none focus:border-red-500"
                  />

                  <button
                    onClick={sendMessage}
                    className="rounded-full bg-red-600 px-6 text-white"
                  >
                    <Send />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default MultiplayerRoom