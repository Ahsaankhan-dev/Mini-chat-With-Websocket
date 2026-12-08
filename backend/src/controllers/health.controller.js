const redis = require("../config/redis");
const logger = require("../lib/logger");
const { ok, serverError } = require("../lib/http-response");

const getHealth = async (req, res) => {
  try {
    await redis.ping();
    return ok(res, { status: "ok", redis: "connected" }, "Service is healthy");
  } catch (error) {
    logger.error("Health check failed:", error.message);
    return serverError(res, "Redis is unavailable");
  }
};

module.exports = { getHealth };
