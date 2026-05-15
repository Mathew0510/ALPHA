import { useState } from 'react'
import { MessageCircle, Send } from 'lucide-react'

function ChatPanel() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { user: 'ALPHA System', text: 'Welcome to the multiplayer showroom.' },
    { user: 'Client A', text: 'The red version looks insane 🔥' },
  ])

  const sendMessage = () => {
    if (!message.trim()) return

    setMessages([...messages, { user: 'You', text: message }])
    setMessage('')
  }

  return (
    <div className="glass-card rounded-[2rem] p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <MessageCircle size={24} />
        </div>

        <div>
          <h3 className="text-xl font-black uppercase">Showroom Chat</h3>
          <p className="text-sm text-white/45">Local multiplayer chat demo</p>
        </div>
      </div>

      <div className="h-64 space-y-3 overflow-y-auto rounded-3xl border border-white/10 bg-black/30 p-4">
        {messages.map((msg, index) => (
          <div key={index} className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-red-400">
              {msg.user}
            </p>
            <p className="mt-2 text-white/70">{msg.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
          className="flex-1 rounded-full border border-white/10 bg-black/40 px-5 py-4 text-white outline-none placeholder:text-white/30 focus:border-red-500"
        />

        <button
          onClick={sendMessage}
          className="rounded-full bg-red-600 px-5 text-white transition hover:bg-red-700"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  )
}

export default ChatPanel