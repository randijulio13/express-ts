import { Redis } from "ioredis";
import config from "../config/index.js";

// Redis connection for BullMQ
export const redis = new Redis(config.redis.url, {
  maxRetriesPerRequest: null,
});

// Redis connection for BullMQ events (optional, can use same connection)
export const redisEvents = new Redis(config.redis.url, {
  maxRetriesPerRequest: null,
});

export default redis;
