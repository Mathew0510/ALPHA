import api from './api'

export const getGarage = async () => {
  const { data } = await api.get('/api/garage')
  return data
}

export const addToGarage = async (car) => {
  const { data } = await api.post('/api/garage/add', {
    carId: car.id,
    brand: car.brand,
    name: car.name,
    image: car.image,
    topSpeed: car.topSpeed,
    horsepower: car.horsepower,
    price: car.price,
  })

  return data
}

export const removeFromGarage = async (carId) => {
  const { data } = await api.delete(`/api/garage/${carId}`)
  return data
}