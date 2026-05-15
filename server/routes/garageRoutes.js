import express from 'express'
import {
  getGarage,
  addCarToGarage,
  removeCarFromGarage,
} from '../controllers/garageController.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', protect, getGarage)
router.post('/add', protect, addCarToGarage)
router.delete('/:carId', protect, removeCarFromGarage)

export default router