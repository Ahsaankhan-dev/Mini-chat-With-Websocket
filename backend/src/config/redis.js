import Redis from "ioredis";
import { REDIS_URL } from "./env.js";
import { error as logError, info } from "../lib/logger.js";

const redis = new Redis(REDIS_URL, {
  lazyConnect: false,
  maxRetriesPerRequest: 3,
  retryStrategy: (attempt) => Math.min(attempt * 500, 5000),
});

redis.on("error", (error) => logError("Redis connection error:", error.message));
redis.on("connect", () => info("Connected to Redis"));

export default redis;
