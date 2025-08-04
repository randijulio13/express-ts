import UserRepository from "@/repositories/user.repository";
import { verifyToken } from "@/utils/jwt";
import { getCache } from "@/utils/redis";
import { Request, Response, NextFunction } from "express";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const decoded = verifyToken(token) as { email: string };
  if (!decoded) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const cachedToken = await getCache(`token:${decoded.email}`);
  if (!cachedToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (cachedToken !== token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = await UserRepository.findUserByEmail(decoded.email);
  res.locals.user = user;
  return next();
};
