import { Job } from "bullmq";
import { MailService } from "@/services/mail.service";
import { EmailJobData } from "@/jobs/queues/email.queue";

export const emailProcessor = async (job: Job<EmailJobData>) => {
  const { type, email, name, token } = job.data;

  try {
    switch (type) {
      case "verification":
        await MailService.sendVerificationEmail(email, name, token);
        break;
      case "password-reset":
        await MailService.sendPasswordResetEmail(email, name, token);
        break;
      default:
        throw new Error(`Unknown email type: ${type}`);
    }

    console.log(`Email job ${job.id} completed successfully for ${email}`);
    return { success: true, email, type };
  } catch (error) {
    console.error(`Email job ${job.id} failed for ${email}:`, error);
    throw error;
  }
};
