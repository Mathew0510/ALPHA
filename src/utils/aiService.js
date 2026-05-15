import api from './api'

export const askAlphaAI = async (message) => {
  const { data } = await api.post('/api/ai/ask', { message })
  return data.answer
}