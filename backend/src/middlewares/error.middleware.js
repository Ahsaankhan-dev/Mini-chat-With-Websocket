const logger = require("../lib/logger");
const { notFound, badRequest, serverError } = require("../lib/http-response");

const handleNotFound = (req, res) =>
  notFound(res, `Route ${req.method} ${req.originalUrl} not found`);

const handleError = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return badRequest(res, "Invalid JSON request body");
  }
  logger.error("HTTP request failed:", error.message);
  return serverError(res);
};

module.exports = { handleNotFound, handleError };
