import { Router, Request, Response } from "express";
import UserRouter from "./user.router";
import AuthRouter from "./auth.router";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

router.use("/users", UserRouter);
router.use("/auth", AuthRouter);

export default router;
