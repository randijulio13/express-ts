import { Router, Request, Response } from "express";
import AuthController from "@/controllers/auth.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = Router();

router.post("/login", AuthController.login);
router.post("/register", AuthController.register);
router.get("/verify-email", AuthController.verifyEmail);
router.post("/resend-verification", AuthController.resendVerificationEmail);

router.use(authMiddleware);
router.delete("/logout", AuthController.logout);

router.get("/protected", (_req: Request, res: Response) => {
  res.json({ message: "Protected route", data: res.locals.user });
});

export default router;
