const http = require("http");
const app = require("./app");
const { PORT } = require("./config/env");
const { attachWebSocket } = require("./websocket");
const logger = require("./lib/logger");

const server = http.createServer(app);
attachWebSocket(server);

server.listen(PORT, () => {
  logger.info(`HTTP and WebSocket server listening on port ${PORT}`);
});

server.on("error", (error) => {
  logger.error("Server failed:", error.message);
  process.exitCode = 1;
});
