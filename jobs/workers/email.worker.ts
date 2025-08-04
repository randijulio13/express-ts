import { Worker } from "bullmq";
import { redis } from "@/libs/bullmq";
import { emailProcessor } from "@/jobs/processors/email.processor";

// Email worker for processing email jobs
export const emailWorker = new Worker("email", emailProcessor, {
  connection: redis,
  concurrency: 5, // Process up to 5 jobs concurrently
});

// Worker event listeners
emailWorker.on("completed", (job) => {
  console.log(`Email job ${job.id} completed successfully`);
});

emailWorker.on("failed", (job, err) => {
  console.error(`Email job ${job?.id} failed:`, err.message);
});

emailWorker.on("error", (err) => {
  console.error("Email worker error:", err);
});

emailWorker.on("stalled", (jobId) => {
  console.warn(`Email job ${jobId} stalled`);
});

export default emailWorker;
