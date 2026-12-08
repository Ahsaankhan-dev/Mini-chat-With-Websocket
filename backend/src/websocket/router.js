import { authenticate, sendError } from "./handlers/auth.handler.js";
import { handleRoom } from "./handlers/room.handler.js";
import { handleMulticast } from "./handlers/multicast.handler.js";
import { handleUnicast } from "./handlers/unicast.handler.js";
import { handleBroadcast } from "./handlers/broadcast.handler.js";

const handlers = new Map([
  ["join", handleRoom],
  ["leave", handleRoom],
  ["room", handleMulticast],
  ["dm", handleUnicast],
  ["broadcast", handleBroadcast],
]);

export const routeMessage = async (socket, payload) => {
  if (!socket.userId) {
    if (payload.type !== "auth") {
      sendError(socket, "Authenticate before sending chat messages.");
      return;
    }
    await authenticate(socket, payload);
    return;
  }

  const handler = handlers.get(payload.type);
  if (!handler) {
    sendError(socket, "Unsupported message type.");
    return;
  }
  await handler(socket, payload);
};
