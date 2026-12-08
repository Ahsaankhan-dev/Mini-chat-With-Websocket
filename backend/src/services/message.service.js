import { isValidRoom, isValidText, sanitize } from "../validations/chat.validation.js";
import { isOnline } from "./presence.service.js";
import { isRoomMember } from "./room.service.js";
import { allowMessage } from "./rate-limit.service.js";
import { publishEvent } from "../websocket/pubsub.js";

export const buildMessage = (scope, from, text, details = {}) => ({
  type: "message",
  scope,
  from,
  ...details,
  text,
  timestamp: new Date().toISOString(),
});

export const createOutgoingMessage = async (socket, scope, payload) => {
  const text = sanitize(payload.text);
  if (!isValidText(text)) return { error: "Message must be 1-1000 characters." };

  let message;
  if (scope === "room") {
    const room = sanitize(payload.room);
    if (!isValidRoom(room)) return { error: "Invalid room name." };
    if (!isRoomMember(socket.userId, room)) {
      return { error: "Join the room before sending messages." };
    }
    message = buildMessage(scope, socket.userId, text, { room });
  } else if (scope === "dm") {
    const to = sanitize(payload.to);
    if (!/^[a-zA-Z0-9_]{2,20}$/.test(to)) {
      return { error: "Invalid recipient username." };
    }
    if (!(await isOnline(to))) return { error: "user offline" };
    message = buildMessage(scope, socket.userId, text, { to });
  } else {
    message = buildMessage(scope, socket.userId, text);
  }

  if (!(await allowMessage(socket.userId))) {
    return { error: "Rate limit exceeded. Try again shortly." };
  }
  await publishEvent(message);
  return { message };
};
