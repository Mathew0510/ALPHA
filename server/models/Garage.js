import mongoose from 'mongoose'

const garageSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    cars: [
      {
        carId: Number,
        brand: String,
        name: String,
        image: String,
        topSpeed: String,
        horsepower: String,
        price: String,
      },
    ],
  },
  { timestamps: true }
)

export default mongoose.model('Garage', garageSchema)