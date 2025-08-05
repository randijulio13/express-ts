import UserRepository from "@/repositories/user.repository";
import ValidationException from "@/exception/ValidationException";
import { CreateUserDto } from "@/types/user.type";
import { generateToken } from "@/utils/jwt";
import { deleteCache, setCache } from "@/utils/redis";
import { JobService } from "@/services/job.service";
import { generateVerificationToken } from "@/utils/token";
import bcrypt from "bcrypt";
import edge from "@/libs/edge";
import config from "@/config";
import { emailQueue } from "@/jobs/queues/email.queue";
import { sendEmail } from "@/utils/mail";
import crypto from "crypto";
import dayjs from "dayjs";

export const AuthService = {
  async register(data: CreateUserDto) {
    const existingUser = await UserRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new ValidationException("Email already registered");
    }

    const user = await UserRepository.createUser({
      ...data,
    });

    // Send verification email via job queue
    try {
      await emailQueue.add("verification", {
        id: user.id,
        email: user.email,
        name: user.name,
      });
    } catch (error) {
      console.error("Failed to add verification email job:", error);
      // Don't throw error here, user is still created
    }

    return user;
  },

  async sendVerificationEmail(id: string, email: string, name: string) {
    const expires = dayjs().add(25, "hour").unix(); // 24 hours

    const signature = crypto
      .createHmac("sha256", config.appSecret)
      .update(`${id}:${expires.toString()}`)
      .digest("hex");

    const verificationUrl = new URL(`${config.frontendUrl}/auth/verify-email`);
    verificationUrl.searchParams.set("id", id);
    verificationUrl.searchParams.set("expires", expires.toString());
    verificationUrl.searchParams.set("signature", signature);

    const html = await edge.render("email/verification", {
      name,
      verificationUrl: verificationUrl.toString(),
      appName: config.appName,
    });

    const info = await sendEmail(email, "Email Verification", html);

    console.log("Email sent: %s", info.messageId);
    return info;
  },

  async login(email: string, password: string) {
    const user = await UserRepository.findUserWithPasswordByEmail(email);
    if (!user) {
      throw new ValidationException("User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new ValidationException("Invalid password");
    }

    if (!user.emailVerifiedAt) {
      throw new ValidationException("Email not verified");
    }

    const token = generateToken({ email });

    await setCache(`token:${email}`, token, 60 * 60 * 24);
    return {
      token,
    };
  },

  async logout(email: string) {
    await deleteCache(`token:${email}`);
  },

  async verifyEmail(id: string) {
    const user = await UserRepository.findUserById(id);

    if (!user) {
      throw new ValidationException("User not found");
    }

    if (user.emailVerifiedAt) {
      throw new ValidationException("Email is already verified");
    }

    await UserRepository.updateUser(user.id, {
      emailVerifiedAt: dayjs().toDate(),
    });

    return { message: "Email verified successfully" };
  },
};
