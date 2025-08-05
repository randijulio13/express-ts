import { emailQueue } from "../jobs/queues/email.queue";
import { EmailJobData } from "@/jobs/processors/email.processor";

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
};
