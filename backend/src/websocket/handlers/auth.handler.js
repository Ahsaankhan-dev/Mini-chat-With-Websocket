import { isValidUsername, sanitize } from "../../validations/chat.validation.js";
import * as presence from "../../services/presence.service.js";
import {
  getClient,
  setClient,
  removeClient,
  getClients,
} from "../connection-store.js";
import { error as logError } from "../../lib/logger.js";

export const sendError = (socket, message) => {
  if (socket.readyState === 1) socket.send(JSON.stringify({ type: "error", message }));
};

export const broadcastPresence = async () => {
  const onlineUserIds = await presence.listUsers();
  const payload = JSON.stringify({ type: "presence", onlineUserIds });
  for (const socket of getClients().values()) {
    if (socket.readyState === 1) socket.send(payload);
  }
};

export const authenticate = async (socket, payload) => {
  const userId = sanitize(payload.userId);
  if (!isValidUsername(userId)) {
    sendError(socket, "Invalid username. Use 2-20 letters, numbers, or underscores.");
    return;
  }

  const previous = getClient(userId);
  socket.userId = userId;
  setClient(userId, socket);
  if (previous && previous !== socket) previous.close(4001, "Replaced by a newer connection");

  try {
    await presence.addUser(userId);
    await broadcastPresence();
  } catch (error) {
    removeClient(userId, socket);
    socket.close(1011, "Presence service unavailable");
    logError("Unable to authenticate WebSocket user:", error.message);
  }
};

export const handleDisconnect = async (socket) => {
  if (!socket.userId || !removeClient(socket.userId, socket)) return;
  try {
    await presence.removeUser(socket.userId);
    await broadcastPresence();
  } catch (error) {
    logError("Unable to update presence after disconnect:", error.message);
  }
};
