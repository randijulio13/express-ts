import { Job } from "bullmq";
import { AuthService } from "@/services/auth.service";

export interface EmailJobData {
  id: string;
  email: string;
  name: string;
}

export const emailProcessor = async (job: Job<EmailJobData>) => {
  const { id, email, name } = job.data;
  const type = job.name;

  try {
    switch (type) {
      case "verification":
        await AuthService.sendVerificationEmail(id, email, name);
        break;

      default:
        throw new Error(`Unknown email type: ${type}`);
    }

    console.log(`Email job ${job.id} completed successfully for ${email}`);
  } catch (error) {
    console.error(`Email job ${job.id} failed for ${email}:`, error);
    throw error;
  }
};
