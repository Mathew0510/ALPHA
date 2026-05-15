import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import http from 'http'
import { Server } from 'socket.io'

import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import aiRoutes from './routes/aiRoutes.js'
import garageRoutes from './routes/garageRoutes.js'
import showroomSocket from './socket/showroomSocket.js'

dotenv.config()
connectDB()

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST', 'DELETE'],
  },
})

showroomSocket(io)

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

app.get('/', (req, res) => {
  res.send('ALPHA API is running')
})

app.use('/api/auth', authRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/garage', garageRoutes)

const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
  console.log(`ALPHA server running on port ${PORT}`)
})