import redis from "../config/redis.js";
import {
  presenceKey,
  presenceConnectionsKey,
  addToSet,
  removeFromSet,
  listSet,
} from "../lib/redis-helper.js";
import { instanceId } from "../websocket/pubsub.js";

export const addUser = async (userId) => {
  await addToSet(redis, presenceKey(), userId);
  await addToSet(redis, presenceConnectionsKey(userId), instanceId);
};

export const removeUser = async (userId) => {
  const connectionsKey = presenceConnectionsKey(userId);
  await removeFromSet(redis, connectionsKey, instanceId);
  if ((await redis.scard(connectionsKey)) === 0) {
    await removeFromSet(redis, presenceKey(), userId);
    await redis.del(connectionsKey);
  }
};
export const listUsers = async () => listSet(redis, presenceKey());
export const isOnline = async (userId) => (await redis.sismember(presenceKey(), userId)) === 1;
