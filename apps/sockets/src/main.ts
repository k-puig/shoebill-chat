import { createServer } from "node:http";

import { Server } from "socket.io";

const httpServer = createServer();
const io = new Server(httpServer, {});

io.on("connection", (socket) => {
  console.log(`connected: ${socket.id}`);
});

if (import.meta.main) {
  httpServer.listen(3000);
}

export default httpServer;
