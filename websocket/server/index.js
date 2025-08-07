const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const PORT = 5000;

const app = express();
const serverHttp = createServer(app);
const cors = require('cors');

const socketIO = new Server(serverHttp, {
    cors: {
      origin: "http://localhost:5173", // Replace with your Vite client's origin (e.g., http://localhost:3000) - це порт клієнта React, який по замовчуванню запускається на Vite
      methods: ["GET", "POST"] // Allowed HTTP methods
    }
  }
);

app.use(cors());

app.get('api', (req, res) => {
  res.json({
    message: 'Hello WebSocket'
  });
});

let users = [];

socketIO.on('connection', (socket) => {
  const date = new Date(Date.now());
  date.setHours(date.getHours() + 3);
  // console.log(date.toLocaleTimeString());
  console.log(`${socket.id} - user connected ${date.toUTCString()}`); 
  // Виводимо в консоль id підключеного користувача
 
  socket.on('message', (data) => { // Прослуховуємо еміти для ідентифікатора message
    console.log('Message', data);

    socketIO.emit('responseMessage', data); // Як тільки сервер отримав дані з ідентифікатором message
    // він ці дані розсилає всім іншим користувачам
  });

  socket.on('newUser', (data) => {
    console.log('user', data);
    users.push(data);
    console.log('users ', users);
    socketIO.emit('responseNewUser', users);
  });

  socket.on('typing', (data) => {
    console.log('typing', data);
    socket.broadcast.emit('responseTyping', data)
  });

  socket.on('disconnectingUser', (data) => {
    console.log('disconnectingUser ', data);
    users = users.filter((user, index, arrayUsers) => 
      user.socketId !== data.socketId
    );
    console.log('users ', users);
  });

  socket.on('disconnect', (data) => {   // Ця функція викличеться при відключенні користувача
    console.log(`${socket.id} - user disconnected ${date.toUTCString()}`);
  });
});

serverHttp.listen(PORT, () => {
  console.log('Server working');
});