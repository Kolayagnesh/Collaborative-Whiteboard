module.exports = (io, socket) => {
  // Handle drawing events
  socket.on("draw", (data) => {
    // Broadcast to all clients except sender for real-time sync
    socket.broadcast.emit("draw", data);
  });

  // Handle clear board events
  socket.on("clearBoard", () => {
    // Broadcast to all clients except sender
    socket.broadcast.emit("clearBoard");
  });

  // Handle user joining
  socket.on("userJoined", (userData) => {
    // Broadcast to all clients except sender
    socket.broadcast.emit("userJoined", userData);
  });

  // Handle user leaving
  socket.on("userLeft", (userData) => {
    // Broadcast to all clients except sender
    socket.broadcast.emit("userLeft", userData);
  });

  // Handle text input
  socket.on("addText", (data) => {
    // Broadcast to all clients except sender
    socket.broadcast.emit("addText", data);
  });

  // Handle shape drawing
  socket.on("addShape", (data) => {
    // Broadcast to all clients except sender
    socket.broadcast.emit("addShape", data);
  });

  // Handle image upload
  socket.on("addImage", (data) => {
    // Broadcast to all clients except sender
    socket.broadcast.emit("addImage", data);
  });
};
