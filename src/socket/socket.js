const socketIo = require('socket.io');
const Message = require('../app/modules/user/message/model/message.model');
const { User } = require('../app/modules/user/Registration/models/user.model');

const socketHandler = (server) => {
  //const io = socketIo(server, { cors: { origin: '*' } });
  const io = socketIo(server, {
    cors: {
      origin: "*", // Allow any origin for testing. For production, restrict this.
      methods: ["GET", "POST", "PATCH", "DELETE"],
      credentials: true,
    },
  });
  const onlineUsers = {}; 

  io.on('connection', (socket) => {
    socket.on('user-online', async (userId) => {
      
      onlineUsers[userId] = { socketId: socket.id, online: true };

      await User.findByIdAndUpdate(userId, { online: true });
      io.emit('update-user-status', { userId, online: true });
    });

    socket.on('send-message', async ({ sender, receiver, message }) => {
      
      const newMessage = new Message({ sender, receiver, message });
      await newMessage.save();

      if (onlineUsers[receiver]) {
        io.to(onlineUsers[receiver].socketId).emit('receive-message', {sender , message});
      }
    });

    socket.on('typing', ({ sender, receiver }) => {
      if (onlineUsers[receiver]) {
        io.to(onlineUsers[receiver].socketId).emit('user-typing', sender);
      }
    });

    socket.on('disconnect', async () => {
      const userId = Object.keys(onlineUsers).find(id => onlineUsers[id].socketId === socket.id);
      if (userId) {
        delete onlineUsers[userId];
        await User.findByIdAndUpdate(userId, { online: false });
        io.emit('update-user-status', { userId, online: false });
      }
    });
  });
};

module.exports = socketHandler;
