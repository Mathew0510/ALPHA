import mongoose from 'mongoose'

const roomSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
      unique: true,
    },
    activeCar: {
      type: String,
      default: 'Bugatti Chiron Super Sport',
    },
    messages: [
      {
        user: String,
        text: String,
        time: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
)

export default mongoose.model('Room', roomSchema)