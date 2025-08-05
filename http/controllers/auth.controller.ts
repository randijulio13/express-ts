import { Request, Response, NextFunction } from "express";
import { AuthService } from "@/services/auth.service";
import { loginSchema, registerSchema } from "@/validators/user.validator";
import { z } from "zod";

const verifyEmailSchema = z.object({
  id: z.string().min(1, "ID is required"),
  expires: z.string().min(1, "Expires is required"),
  signature: z.string().min(1, "Signature is required"),
});

const AuthController = {
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { error, data } = loginSchema.safeParse(req.body);
      if (error) {
        res
          .status(400)
          .json({ errors: error.issues.map((issue) => issue.message) });
        return;
      }

      const token = await AuthService.login(data.email, data.password);
      res.json({ data: token });
      return;
    } catch (error) {
      next(error);
      return;
    }
  },

  async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email } = res.locals.user;
      await AuthService.logout(email);
      res.json({ message: "Logged out successfully" });
    } catch (error) {
      next(error);
      return;
    }
  },

  async register(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { error, data } = registerSchema.safeParse(req.body);
      if (error) {
        res
          .status(400)
          .json({ errors: error.issues.map((issue) => issue.message) });
        return;
      }

      const user = await AuthService.register(data);
      res.json({
        message:
          "Registration successful. Please check your email to verify your account.",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      next(error);
      return;
    }
  },

  async verifyEmail(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { error, data } = verifyEmailSchema.safeParse(req.query);
      if (error) {
        res
          .status(400)
          .json({ errors: error.issues.map((issue) => issue.message) });
        return;
      }

      const result = await AuthService.verifyEmail(data.id);
      res.json(result);
    } catch (error) {
      next(error);
      return;
    }
  },
};

export default AuthController;
