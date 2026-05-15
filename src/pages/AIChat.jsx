import { useState } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { askAlphaAI } from '../utils/aiService'
import { Bot, Send } from 'lucide-react'

function AIChat() {
  const [message, setMessage] = useState('')
  const [chat, setChat] = useState([
    {
      role: 'ai',
      text: 'Welcome to ALPHA AI. Ask me to recommend, compare, or explain any supercar.',
    },
  ])
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!message.trim()) return

    const userMessage = message
    setMessage('')
    setChat((prev) => [...prev, { role: 'user', text: userMessage }])
    setLoading(true)

    try {
      const answer = await askAlphaAI(userMessage)
      setChat((prev) => [...prev, { role: 'ai', text: answer }])
    } catch (error) {
      setChat((prev) => [
        ...prev,
        {
          role: 'ai',
          text: 'AI service failed. Check backend and Gemini API key.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <section className="px-6 pb-28 pt-36">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.5em] text-red-500">
              Real AI Assistant
            </p>
            <h1 className="mt-4 text-5xl font-black uppercase md:text-7xl">
              ALPHA AI
            </h1>
          </div>

          <div className="glass-card rounded-[2rem] p-6">
            <div className="h-[520px] space-y-5 overflow-y-auto rounded-[1.5rem] border border-white/10 bg-black/30 p-5">
              {chat.map((item, index) => (
                <div
                  key={index}
                  className={`max-w-[85%] rounded-3xl p-5 ${
                    item.role === 'user'
                      ? 'ml-auto bg-red-600 text-white'
                      : 'bg-white/5 text-white/70'
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-8">{item.text}</p>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3 text-white/50">
                  <Bot className="text-red-500" />
                  ALPHA AI is thinking...
                </div>
              )}
            </div>

            <div className="mt-5 flex gap-3">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about speed, luxury, comparison..."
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
      </section>

      <Footer />
    </main>
  )
}

export default AIChat