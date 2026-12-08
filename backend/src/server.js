import http from "node:http";
import app from "./app.js";
import { PORT } from "./config/env.js";
import { attachWebSocket } from "./websocket/index.js";
import { error as logError, info } from "./lib/logger.js";
import { closeSubscriber } from "./websocket/pubsub.js";
import { handleDisconnect } from "./websocket/handlers/auth.handler.js";
import redis from "./config/redis.js";

const server = http.createServer(app);
const webSocketServer = attachWebSocket(server);

server.listen(PORT, () => {
  info(`HTTP and WebSocket server listening on port ${PORT}`);
});

server.on("error", (error) => {
  logError("Server failed:", error.message);
  process.exitCode = 1;
});

let shuttingDown = false;
const shutdown = async (signal) => {
  if (shuttingDown) return;
  shuttingDown = true;
  info(`Received ${signal}; shutting down`);

  try {
    const sockets = [...webSocketServer.clients];
    for (const socket of sockets) {
      await handleDisconnect(socket);
      socket.close(1001, "Server shutting down");
    }
    await new Promise((resolve) => webSocketServer.close(resolve));
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    await closeSubscriber();
    await redis.quit();
  } catch (error) {
    logError("Graceful shutdown failed:", error.message);
    process.exitCode = 1;
    redis.disconnect();
  }
};

process.on("SIGINT", () => { shutdown("SIGINT").catch((error) => logError(error.message)); });
process.on("SIGTERM", () => { shutdown("SIGTERM").catch((error) => logError(error.message)); });
