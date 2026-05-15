import { useState } from 'react'

function useVoiceCommands() {
  const [listening, setListening] = useState(false)
  const [lastCommand, setLastCommand] = useState('No command yet')

  const startListening = ({ onRain, onNight, onDay, onShowroom }) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert('Voice control is not supported in this browser. Use Chrome.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => setListening(true)

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase()
      setLastCommand(command)

      if (command.includes('rain')) onRain()
      if (command.includes('night')) onNight()
      if (command.includes('day')) onDay()
      if (command.includes('showroom')) onShowroom()
    }

    recognition.onend = () => setListening(false)

    recognition.start()
  }

  return { listening, lastCommand, startListening }
}

export default useVoiceCommands