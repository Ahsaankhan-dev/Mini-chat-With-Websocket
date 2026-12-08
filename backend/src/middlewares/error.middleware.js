import { error as logError } from "../lib/logger.js";
import { buildError, HTTP_STATUS } from "../lib/http-response.js";

export const handleNotFound = (req, res) =>
  res.status(HTTP_STATUS.NOT_FOUND).json(
    buildError(`Route ${req.method} ${req.originalUrl} not found`),
  );

export const handleError = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return res.status(HTTP_STATUS.BAD_REQUEST).json(buildError("Invalid JSON request body"));
  }
  logError("HTTP request failed:", error.message);
  return res.status(HTTP_STATUS.INTERNAL_SERVER).json(
    buildError("Internal server error", null, error),
  );
};
