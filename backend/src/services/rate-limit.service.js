import redis from "../config/redis.js";
import { rateLimitKey } from "../lib/redis-helper.js";

const MAX_MESSAGES = 20;
const WINDOW_SECONDS = 10;

export const allowMessage = async (userId) => {
  const key = rateLimitKey(userId);
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, WINDOW_SECONDS);
  return count <= MAX_MESSAGES;
};
