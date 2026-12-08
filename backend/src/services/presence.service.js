import redis from "../config/redis.js";
import {
  presenceKey,
  addToSet,
  removeFromSet,
  listSet,
} from "../lib/redis-helper.js";

export const addUser = async (userId) => addToSet(redis, presenceKey(), userId);
export const removeUser = async (userId) => removeFromSet(redis, presenceKey(), userId);
export const listUsers = async () => listSet(redis, presenceKey());
