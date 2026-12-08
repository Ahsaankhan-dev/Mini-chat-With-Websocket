import redis from "../config/redis.js";
import { error as logError } from "../lib/logger.js";
import { buildResponse, buildError, HTTP_STATUS } from "../lib/http-response.js";

export const getHealth = async (req, res) => {
  try {
    await redis.ping();
    return res.status(HTTP_STATUS.OK).json(
      buildResponse("Service is healthy", { status: "ok", redis: "connected" }),
    );
  } catch (error) {
    logError("Health check failed:", error.message);
    return res.status(HTTP_STATUS.INTERNAL_SERVER).json(
      buildError("Redis is unavailable", null, error),
    );
  }
};
