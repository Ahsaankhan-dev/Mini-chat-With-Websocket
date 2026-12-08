const { authenticate, sendError } = require("./handlers/auth.handler");

const routeMessage = async (socket, payload) => {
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

module.exports = { routeMessage };
