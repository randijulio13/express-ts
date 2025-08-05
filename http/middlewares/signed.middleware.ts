import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import config from "@/config";
import crypto from "crypto";
import dayjs from "dayjs";

export const SignedMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id, expires } = req.query;

  if (!id || !expires || !req.query.signature) {
    return res.status(400).json({ message: "Invalid request" });
  }

  if (expires < dayjs().unix().toString()) {
    return res.status(400).json({ message: "Expired request" });
  }

  const signature = crypto
    .createHmac("sha256", config.appSecret)
    .update(`${id}:${expires}`)
    .digest("hex");

  const isSignatureValid = crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(req.query.signature as string)
  );

  if (!isSignatureValid) {
    return res.status(400).json({ message: "Invalid signature" });
  }

  return next();
};
