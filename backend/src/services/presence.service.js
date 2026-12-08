const redis = require("../config/redis");
const { presenceKey, addToSet, removeFromSet, listSet } = require("../lib/redis-helper");

const addUser = async (userId) => addToSet(redis, presenceKey(), userId);
const removeUser = async (userId) => removeFromSet(redis, presenceKey(), userId);
const listUsers = async () => listSet(redis, presenceKey());

module.exports = { addUser, removeUser, listUsers };
