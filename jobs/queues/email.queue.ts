import { Queue } from "bullmq";
import { redis } from "@/libs/bullmq";

// Email queue for handling email sending jobs
export const emailQueue = new Queue("email", {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 2000,
    },
    removeOnComplete: 100,
    removeOnFail: 50,
  },
});

export const getEmailQueueStats = async () => {
  const waiting = await emailQueue.getWaiting();
  const active = await emailQueue.getActive();
  const completed = await emailQueue.getCompleted();
  const failed = await emailQueue.getFailed();

  return {
    waiting: waiting.length,
    active: active.length,
    completed: completed.length,
    failed: failed.length,
  };
};

// Clean completed and failed jobs
export const cleanEmailQueue = async () => {
  await emailQueue.clean(1000 * 60 * 60 * 24, "completed" as any); // Clean jobs older than 24 hours
  await emailQueue.clean(1000 * 60 * 60 * 24, "failed" as any); // Clean failed jobs older than 24 hours
  console.log("Email queue cleaned");
};

export default emailQueue;
