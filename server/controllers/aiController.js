import axios from 'axios'

export const askAI = async (req, res) => {
  try {
    const { message } = req.body

    if (!message) {
      return res.status(400).json({ message: 'Message is required' })
    }

    const prompt = `
You are ALPHA AI, a luxury automotive assistant.
Help users choose supercars, compare specs, explain performance, and recommend cars.
User message: ${message}
`

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }
    )

    const answer =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'I could not generate a response.'

    res.json({ answer })
  } catch (error) {
    res.status(500).json({
      message: 'AI request failed',
      error: error.message,
    })
  }
}