import { Router } from "express";
import { JobController } from "../controllers/job.controller.js";

const router = Router();

// Get queue statistics
router.get("/stats", JobController.getQueueStats);

// Clean completed and failed jobs
router.post("/clean", JobController.cleanQueue);

// Test email job (for development/testing)
router.post("/test-email", JobController.testEmailJob);

export default router;
