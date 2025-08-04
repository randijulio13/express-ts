import { emailWorker } from "@/jobs/workers/email.worker";

// Start all workers
export const startWorkers = () => {
  console.log("Starting BullMQ workers...");

  // Email worker is already started when imported
  console.log("✅ Email worker started");

  // Graceful shutdown
  process.on("SIGTERM", async () => {
    console.log("Shutting down workers...");
    await emailWorker.close();
    process.exit(0);
  });

  process.on("SIGINT", async () => {
    console.log("Shutting down workers...");
    await emailWorker.close();
    process.exit(0);
  });
};

export default startWorkers;
