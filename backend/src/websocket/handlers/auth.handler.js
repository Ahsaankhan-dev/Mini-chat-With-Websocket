const { isValidUsername, sanitize } = require("../../validations/chat.validation");
const presence = require("../../services/presence.service");
const { getClient, setClient, removeClient, getClients } = require("../connection-store");
const logger = require("../../lib/logger");

const sendError = (socket, message) => {
  if (socket.readyState === 1) socket.send(JSON.stringify({ type: "error", message }));
};

const broadcastPresence = async () => {
  const onlineUserIds = await presence.listUsers();
  const payload = JSON.stringify({ type: "presence", onlineUserIds });
  for (const socket of getClients().values()) {
    if (socket.readyState === 1) socket.send(payload);
  }
};

const authenticate = async (socket, payload) => {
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
    logger.error("Unable to authenticate WebSocket user:", error.message);
  }
};

const handleDisconnect = async (socket) => {
  if (!socket.userId || !removeClient(socket.userId, socket)) return;
  try {
    await presence.removeUser(socket.userId);
    await broadcastPresence();
  } catch (error) {
    logger.error("Unable to update presence after disconnect:", error.message);
  }
};

module.exports = { authenticate, handleDisconnect, broadcastPresence, sendError };
