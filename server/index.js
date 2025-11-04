const express=require("express")
const http=require("http")
const path=require("path")
const app=express()
const {Server}=require("socket.io") 
const server=http.createServer(app)
const PORT=3000

app.use(express.static(path.resolve("../client/public")))
app.get("/",(req,res)=>{
  return res.sendFile("../client/public/index.html")
})

const io =new Server(server);

io.on("connection",(socket)=>{
  socket.on("user-msg",(msg)=>{
    console.log(msg);
   io.emit("message",msg);
  })
})
server.listen(PORT,()=>{
  console.log(`server is listening at port:${PORT}`);
})
