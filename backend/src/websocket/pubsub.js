import { randomUUID } from "node:crypto";
import redis from "../config/redis.js";
import { chatEventsChannel } from "../lib/redis-helper.js";
import { error as logError, info } from "../lib/logger.js";

const publisher = redis;
const subscriber = redis.duplicate();
export const instanceId = randomUUID();

export const publishEvent = async (data) => {
  await publisher.publish(
    chatEventsChannel(),
    JSON.stringify({ origin: instanceId, data }),
  );
};

export const startSubscriber = async (onMessage) => {
  subscriber.on("message", (channel, raw) => {
    if (channel !== chatEventsChannel()) return;
    try {
      const event = JSON.parse(raw.toString());
      if (event.origin !== instanceId && event.data) onMessage(event.data);
    } catch (error) {
      logError("Invalid chat pub/sub event:", error.message);
    }
  });
  subscriber.on("error", (error) => logError("Redis subscriber error:", error.message));
  await subscriber.subscribe(chatEventsChannel());
  info("Subscribed to chat events");
};

export const closeSubscriber = async () => {
  if (subscriber.status !== "end") await subscriber.quit();
};
