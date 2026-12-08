import http from "node:http";
import app from "./app.js";
import { PORT } from "./config/env.js";
import { attachWebSocket } from "./websocket/index.js";
import { error as logError, info } from "./lib/logger.js";

const server = http.createServer(app);
attachWebSocket(server);

server.listen(PORT, () => {
  info(`HTTP and WebSocket server listening on port ${PORT}`);
});

server.on("error", (error) => {
  logError("Server failed:", error.message);
  process.exitCode = 1;
});
