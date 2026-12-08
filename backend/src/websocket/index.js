const WebSocket = require("ws");
const { routeMessage } = require("./router");
const { handleDisconnect, sendError } = require("./handlers/auth.handler");
const logger = require("../lib/logger");

const attachWebSocket = (server) => {
  const webSocketServer = new WebSocket.Server({ server });
  const heartbeat = setInterval(() => {
    for (const socket of webSocketServer.clients) {
      if (socket.isAlive === false) {
        socket.terminate();
        continue;
      }
      socket.isAlive = false;
      socket.ping();
    }
  }, 30000);

  webSocketServer.on("close", () => clearInterval(heartbeat));
  webSocketServer.on("connection", (socket) => {
    socket.isAlive = true;
    socket.on("pong", () => { socket.isAlive = true; });
    socket.on("message", async (raw) => {
      let payload;
      try {
        payload = JSON.parse(raw.toString());
      } catch {
        sendError(socket, "Invalid JSON message.");
        return;
      }
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        sendError(socket, "Message must be a JSON object.");
        return;
      }
      try {
        await routeMessage(socket, payload);
      } catch (error) {
        logger.error("WebSocket message handler failed:", error.message);
        sendError(socket, "Unable to process message.");
      }
    });
    socket.on("close", () => {
      handleDisconnect(socket).catch((error) => {
        logger.error("WebSocket close handler failed:", error.message);
      });
    });
    socket.on("error", (error) => logger.warn("WebSocket error:", error.message));
  });

  return webSocketServer;
};

module.exports = { attachWebSocket };
