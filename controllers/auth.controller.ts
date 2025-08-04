import { Request, Response, NextFunction } from "express";
import { AuthService } from "@/services/auth.service";
import { loginSchema, registerSchema } from "@/validators/user.validator";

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
      res.json({ data: user });
    } catch (error) {
      next(error);
      return;
    }
  },
};

export default AuthController;
