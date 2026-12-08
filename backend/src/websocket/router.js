import { authenticate, sendError } from "./handlers/auth.handler.js";

export const routeMessage = async (socket, payload) => {
  if (!socket.userId) {
    if (payload.type !== "auth") {
      sendError(socket, "Authenticate before sending chat messages.");
      return;
    }
    await authenticate(socket, payload);
    return;
  }

  sendError(socket, "Unsupported message type.");
};
