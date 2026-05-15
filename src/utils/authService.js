import api from './api'

export const register = async (formData) => {
  const { data } = await api.post('/api/auth/register', formData)
  localStorage.setItem('alphaUser', JSON.stringify(data))
  return data
}

export const login = async (formData) => {
  const { data } = await api.post('/api/auth/login', formData)
  localStorage.setItem('alphaUser', JSON.stringify(data))
  return data
}

export const logout = () => {
  localStorage.removeItem('alphaUser')
}

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('alphaUser'))
}