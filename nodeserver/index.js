const { Server } = require("socket.io");
const http = require("http");
const express = require("express");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));


const user= {};

io.on('connection', socket =>{
    socket.on('new-user-joined', name =>{
        console.log("Usetr Conn" , name)
        user[socket.id]= name;
        socket.broadcast.emit('user-joined', name)
    });
    socket.on('send', message=>{
        socket.broadcast.emit('recieve', {message: message, name: user[socket.id]})
    });

    socket.on('disconnect', message=>{
        socket.broadcast.emit('left', user[socket.id])
        delete user[socket.id]
    })
})