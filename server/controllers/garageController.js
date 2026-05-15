import Garage from '../models/Garage.js'

export const getGarage = async (req, res) => {
  try {
    let garage = await Garage.findOne({ user: req.user._id })

    if (!garage) {
      garage = await Garage.create({
        user: req.user._id,
        cars: [],
      })
    }

    res.json(garage)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const addCarToGarage = async (req, res) => {
  try {
    const car = req.body

    let garage = await Garage.findOne({ user: req.user._id })

    if (!garage) {
      garage = await Garage.create({
        user: req.user._id,
        cars: [],
      })
    }

    const exists = garage.cars.find((item) => item.carId === car.carId)

    if (!exists) {
      garage.cars.push(car)
      await garage.save()
    }

    res.json(garage)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const removeCarFromGarage = async (req, res) => {
  try {
    const { carId } = req.params

    const garage = await Garage.findOne({ user: req.user._id })

    if (!garage) {
      return res.status(404).json({ message: 'Garage not found' })
    }

    garage.cars = garage.cars.filter(
      (car) => car.carId !== Number(carId)
    )

    await garage.save()

    res.json(garage)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}