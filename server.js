const app = require('express')();
const httpServer = require('https').createServer(app);

const { Server } = require("socket.io");
const io = new Server(httpServer, { cors: {origin: "*"} });

io.on("connection", (socket) => {
  socket.on('sendmessage',(payload)=>{
    io.emit('sendmessage', payload)
  })
});

httpServer.listen(8000,()=>{
    console.log('app is running')
})