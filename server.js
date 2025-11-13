require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/auth',(req,res)=>{
  const {username}=req.body;
  const token = jwt.sign({sub:username}, "secret");
  res.json({token});
});

const server = http.createServer(app);
const io = new Server(server);

io.use((socket,next)=>{
  const t = socket.handshake.auth.token;
  const payload = jwt.verify(t,"secret");
  socket.user=payload.sub;
  next();
});

io.on("connection",(socket)=>{
  socket.on("message:send",(text)=>io.emit("message:new",{from:socket.user,text}));
});

server.listen(3001);
