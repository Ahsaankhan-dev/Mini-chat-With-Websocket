const Redis = require("ioredis");
const { REDIS_URL } = require("./env");
const logger = require("../lib/logger");

const redis = new Redis(REDIS_URL, {
  lazyConnect: false,
  maxRetriesPerRequest: 3,
  retryStrategy: (attempt) => Math.min(attempt * 500, 5000),
});

redis.on("error", (error) => logger.error("Redis connection error:", error.message));
redis.on("connect", () => logger.info("Connected to Redis"));

module.exports = redis;
