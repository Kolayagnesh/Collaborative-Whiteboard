const express = require("express");
const http = require("http");
const socketio = require("socket.io");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const boardSocket = require("./sockets/board");

const app = express();
const server = http.createServer(app);

const io = socketio(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.use(cors());
app.use(express.json());

// Connect auth routes
app.use("/api/auth", authRoutes);

// Store connected users
const connectedUsers = new Map();

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Handle user joining
  socket.on("userJoined", (userData) => {
    connectedUsers.set(socket.id, userData);
    io.emit("userList", Array.from(connectedUsers.values()));
    console.log("User joined:", userData.username);
  });

  // Handle drawing events
  socket.on("draw", (data) => {
    // Broadcast to all clients including sender for perfect sync
    io.emit("draw", data);
  });

  // Handle clear board
  socket.on("clearBoard", () => {
    const userData = connectedUsers.get(socket.id);
    const username = userData ? userData.username : "Unknown user";
    console.log(`Board cleared by ${username} (${socket.id})`);
    
    // Broadcast to all clients
    io.emit("clearBoard");
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    const userData = connectedUsers.get(socket.id);
    if (userData) {
      connectedUsers.delete(socket.id);
      io.emit("userList", Array.from(connectedUsers.values()));
      console.log("User disconnected:", userData.username);
    }
    console.log("Client disconnected:", socket.id);
  });

  // Use board socket handlers
  boardSocket(io, socket);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
