export const presenceKey = () => "presence:online";
export const presenceConnectionsKey = (userId) => `presence:connections:${userId}`;
export const rateLimitKey = (userId) => `rate-limit:${userId}`;
export const roomKey = (room) => `room:${room}`;
export const chatEventsChannel = () => "chat:events";

export const addToSet = (redis, key, value) => redis.sadd(key, value);
export const removeFromSet = (redis, key, value) => redis.srem(key, value);
export const listSet = (redis, key) => redis.smembers(key);
