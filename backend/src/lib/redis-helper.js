const presenceKey = () => "presence:online";
const rateLimitKey = (userId) => `rate-limit:${userId}`;
const roomKey = (room) => `room:${room}`;

const addToSet = (redis, key, value) => redis.sadd(key, value);
const removeFromSet = (redis, key, value) => redis.srem(key, value);
const listSet = (redis, key) => redis.smembers(key);

module.exports = {
  presenceKey,
  rateLimitKey,
  roomKey,
  addToSet,
  removeFromSet,
  listSet,
};
