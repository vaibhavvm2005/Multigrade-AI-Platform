module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('join-class', (classId) => {
      socket.join(`class-${classId}`);
      console.log(`Socket ${socket.id} joined class ${classId}`);
    });

    socket.on('student-progress', (data) => {
      io.to(`class-${data.classId}`).emit('progress-update', data);
    });

    socket.on('teacher-message', (data) => {
      io.to(`class-${data.classId}`).emit('new-message', data);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
};