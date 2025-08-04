import jwt from "jsonwebtoken";
import config from "@/config";
import { StringValue } from "ms";

export const generateToken = (payload: any) => {
  return jwt.sign(payload, config.jwt.secret as string, {
    expiresIn: config.jwt.expiresIn as StringValue,
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, config.jwt.secret as string);
};
