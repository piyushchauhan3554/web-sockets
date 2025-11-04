import express from "express";
import { WebSocketServer } from "ws";

const app = express();
const PORT = 3000;

// Start Express server
const server = app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});

// Attach WebSocket server to same HTTP server
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("New client connected");

  ws.on("message", (data) => {
    console.log(`Data from client: ${data}`);
  });

  ws.send("Thanks buddy!!");
});
