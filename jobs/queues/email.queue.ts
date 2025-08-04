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

// Job types for email queue
export interface EmailJobData {
  type: "verification" | "password-reset";
  email: string;
  name: string;
  token: string;
}

export default emailQueue;
