const showroomSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    socket.on('join-room', ({ roomId, username }) => {
      socket.join(roomId)

      io.to(roomId).emit('user-joined', {
        username,
        message: `${username} joined the showroom`,
      })
    })

    socket.on('send-message', ({ roomId, username, message }) => {
      io.to(roomId).emit('receive-message', {
        username,
        message,
        time: new Date(),
      })
    })

    socket.on('change-car', ({ roomId, carName }) => {
      io.to(roomId).emit('car-changed', {
        carName,
      })
    })

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id)
    })
  })
}

export default showroomSocket