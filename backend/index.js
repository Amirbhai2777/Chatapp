


// import express from 'express';
// import dotenv from 'dotenv';
// import AuthRoutes from './routes/Auth.js';
// import DbCon from './utils/db.js';
// import MessageRoutes from './routes/Message.js';
// import cors from 'cors';
// import { Server } from 'socket.io'
// import { createServer } from 'http'


// dotenv.config();
// const PORT = process.env.PORT || 5000;

// // Connect to database
// DbCon();

// const app = express();
// app.use(express.static('public'))
// app.use(express.json());

// app.use(cors());

// // ✅ Mount routes properly
// app.use('/api/auth', AuthRoutes);
// app.use('/api/messages', MessageRoutes);


// //socketio connection
// const server = createServer(app);
// const io = Server(server, {
//   cors: {
//     origin: '*',
//     methods: ['GET', 'POST'],
//   }
// })

// io.on('connection', (socket) => {
//   console.log('A user connected:', socket.id);

//   // socket.on('chat message', (msg) => {
//   //   console.log('Message: ' + msg);
//   //   io.emit('chat message', msg);
//   // });
//   socket.on('disconnect', () => {
//     console.log('User disconnected:', socket.id);
//   });
// });


// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });



import express from 'express';
import dotenv from 'dotenv';
import AuthRoutes from './routes/Auth.js';
import DbCon from './utils/db.js';
import MessageRoutes from './routes/Message.js';
import cors from 'cors';
import { Server } from 'socket.io';
import { createServer } from 'http';

dotenv.config();
const PORT = process.env.PORT || 4000;

// Connect to database
DbCon();

const app = express();
app.use(express.static('public'));
app.use(express.json());
app.use(cors());

// ✅ Mount routes
app.use('/api/auth', AuthRoutes);
app.use('/api/messages', MessageRoutes);

// ✅ Create HTTP server and attach Socket.IO
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // or 'http://localhost:5173' if you want to restrict it
    methods: ['GET', 'POST'],
  },
});

let users = []
const Addusers = (userId, socketId) => {
  !users.some((user) => user.userId === userId) &&
    users.push({ userId, socketId })
}
const ReomveUser = (socketId) => {
  users = users.filter((user) => user.socketId !== socketId)
}
const GetUser = (userId) => {
  return users.find((user) => user.userId === userId)
}

io.on('connection', (socket) => {
  console.log('✅ A user connected:', socket.id);

  socket.on('AddUserSocket', (userId) => {
    console.log('userid', userId)
    Addusers(userId, socket.id)
    io.emit('getUsers', users)
    console.log('usersfromscoket', users)

  });


  // 🔹 Step 2: Handle chat messages
  socket.on('sendMessage', (data) => {
    const { senderId, receiverId, message } = data.messagedata;
    console.log('revierId', receiverId)
    const user = GetUser(receiverId);
    console.log('senderUser', user)
    if (user?.socketId) {
      io.to(user.socketId).emit('receiveMessage', {
        userId: senderId,
        message,
      });
    } else {
      console.log('Receiver not connected');
    }
    console.log('messagedata', data);
  });


  socket.on('disconnect', () => {
    console.log('a user disconnected')
    ReomveUser(socket.id)
    io.emit('getUsers', users)
    console.log(users)
  })
});

// ✅ Use server.listen (not app.listen)
server.listen(PORT, () => {
  console.log(`🚀 Server running with Socket.IO on port ${PORT}`);
});
