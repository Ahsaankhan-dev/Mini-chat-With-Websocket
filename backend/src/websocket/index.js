import { WebSocketServer } from "ws";
import { routeMessage } from "./router.js";
import { handleDisconnect, sendError } from "./handlers/auth.handler.js";
import { error as logError, warn } from "../lib/logger.js";
import { startSubscriber } from "./pubsub.js";
import { deliverMessage } from "./delivery.js";

export const attachWebSocket = (server) => {
  const webSocketServer = new WebSocketServer({ server });
  startSubscriber(deliverMessage).catch((error) => {
    logError("Unable to subscribe to chat events:", error.message);
  });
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
        logError("WebSocket message handler failed:", error.message);
        sendError(socket, "Unable to process message.");
      }
    });
    socket.on("close", () => {
      handleDisconnect(socket).catch((error) => {
        logError("WebSocket close handler failed:", error.message);
      });
    });
    socket.on("error", (error) => warn("WebSocket error:", error.message));
  });

  return webSocketServer;
};
