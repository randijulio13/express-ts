import { emailQueue, EmailJobData } from "../jobs/queues/email.queue.js";

export const JobService = {
  // Add email verification job to queue
  async addEmailVerificationJob(email: string, name: string, token: string) {
    const jobData: EmailJobData = {
      type: "verification",
      email,
      name,
      token,
    };

    const job = await emailQueue.add("email-verification", jobData, {
      priority: 1,
      delay: 0, // Send immediately
    });

    console.log(`Email verification job added to queue: ${job.id}`);
    return job;
  },

  // Add password reset job to queue
  async addPasswordResetJob(email: string, name: string, token: string) {
    const jobData: EmailJobData = {
      type: "password-reset",
      email,
      name,
      token,
    };

    const job = await emailQueue.add("password-reset", jobData, {
      priority: 1,
      delay: 0, // Send immediately
    });

    console.log(`Password reset job added to queue: ${job.id}`);
    return job;
  },

  // Get queue statistics
  async getEmailQueueStats() {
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
  },

  // Clean completed and failed jobs
  async cleanEmailQueue() {
    await emailQueue.clean(1000 * 60 * 60 * 24, "completed" as any); // Clean jobs older than 24 hours
    await emailQueue.clean(1000 * 60 * 60 * 24, "failed" as any); // Clean failed jobs older than 24 hours
    console.log("Email queue cleaned");
  },
};
