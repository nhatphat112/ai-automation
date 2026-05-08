import { Provider } from "@nestjs/common";
import { Redis } from "ioredis";
import { Queue } from "bullmq";
import {
  ERROR_ANALYZER_QUEUE,
  NOTIFICATION_QUEUE
} from "./queue.constants.js";

export const REDIS_CONNECTION = "REDIS_CONNECTION";
export const ERROR_ANALYZER_QUEUE_PROVIDER = "ERROR_ANALYZER_QUEUE_PROVIDER";
export const NOTIFICATION_QUEUE_PROVIDER = "NOTIFICATION_QUEUE_PROVIDER";

export const queueProviders: Provider[] = [
  {
    provide: REDIS_CONNECTION,
    useFactory: () =>
      new Redis(process.env.REDIS_URL ?? "redis://localhost:6379")
  },
  {
    provide: ERROR_ANALYZER_QUEUE_PROVIDER,
    inject: [REDIS_CONNECTION],
    useFactory: (connection: Redis) =>
      new Queue(ERROR_ANALYZER_QUEUE, { connection })
  },
  {
    provide: NOTIFICATION_QUEUE_PROVIDER,
    inject: [REDIS_CONNECTION],
    useFactory: (connection: Redis) =>
      new Queue(NOTIFICATION_QUEUE, { connection })
  }
];
