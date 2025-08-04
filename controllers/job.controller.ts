import { Request, Response } from "express";
import { JobService } from "../services/job.service.js";

export const JobController = {
  // Get queue statistics
  async getQueueStats(req: Request, res: Response) {
    try {
      const stats = await JobService.getEmailQueueStats();
      res.json({
        success: true,
        data: stats,
      });
    } catch (error) {
      console.error("Error getting queue stats:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get queue statistics",
      });
    }
  },

  // Clean completed and failed jobs
  async cleanQueue(req: Request, res: Response) {
    try {
      await JobService.cleanEmailQueue();
      res.json({
        success: true,
        message: "Queue cleaned successfully",
      });
    } catch (error) {
      console.error("Error cleaning queue:", error);
      res.status(500).json({
        success: false,
        message: "Failed to clean queue",
      });
    }
  },

  // Test email job (for development/testing)
  async testEmailJob(req: Request, res: Response) {
    try {
      const { email, name, type = "verification" } = req.body;

      if (!email || !name) {
        return res.status(400).json({
          success: false,
          message: "Email and name are required",
        });
      }

      const token = "test-token-" + Date.now();

      if (type === "verification") {
        await JobService.addEmailVerificationJob(email, name, token);
      } else if (type === "password-reset") {
        await JobService.addPasswordResetJob(email, name, token);
      } else {
        return res.status(400).json({
          success: false,
          message: "Invalid job type. Use 'verification' or 'password-reset'",
        });
      }

      res.json({
        success: true,
        message: `${type} email job added to queue`,
        data: { email, name, type, token },
      });
    } catch (error) {
      console.error("Error adding test email job:", error);
      res.status(500).json({
        success: false,
        message: "Failed to add test email job",
      });
    }
  },
};
