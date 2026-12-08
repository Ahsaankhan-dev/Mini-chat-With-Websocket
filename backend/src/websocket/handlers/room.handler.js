import { isValidRoom, sanitize } from "../../validations/chat.validation.js";
import { joinRoom, leaveRoom } from "../../services/room.service.js";
import { sendError } from "./auth.handler.js";

export const handleRoom = async (socket, payload) => {
  const room = sanitize(payload.room);
  if (!isValidRoom(room)) {
    sendError(socket, "Invalid room name. Use 1-30 letters, numbers, dashes, or underscores.");
    return;
  }
  if (payload.type === "join") {
    joinRoom(socket.userId, room);
    return;
  }
  leaveRoom(socket.userId, room);
};
