import UserRepository from "@/repositories/user.repository";
import ValidationException from "@/exception/ValidationException";
import { CreateUserDto } from "@/types/user.type";
import { generateToken } from "@/utils/jwt";
import { deleteCache, setCache } from "@/utils/redis";
import { JobService } from "@/services/job.service";
import { generateVerificationToken } from "@/utils/token";
import bcrypt from "bcrypt";

export const AuthService = {
  async register(data: CreateUserDto) {
    const existingUser = await UserRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new ValidationException("User already exists");
    }

    // Generate verification token
    const verificationToken = generateVerificationToken();
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    const user = await UserRepository.createUser({
      ...data,
      emailVerificationToken: verificationToken,
      emailVerificationExpires: verificationExpires,
    });

    // Send verification email via job queue
    try {
      await JobService.addEmailVerificationJob(
        user.email,
        user.name,
        verificationToken
      );
    } catch (error) {
      console.error("Failed to add verification email job:", error);
      // Don't throw error here, user is still created
    }

    return user;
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

    if (!user.isEmailVerified) {
      throw new ValidationException(
        "Please verify your email before logging in"
      );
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

  async verifyEmail(token: string) {
    const user = await UserRepository.findUserByVerificationToken(token);

    if (!user) {
      throw new ValidationException("Invalid verification token");
    }

    if (user.isEmailVerified) {
      throw new ValidationException("Email is already verified");
    }

    if (
      user.emailVerificationExpires &&
      user.emailVerificationExpires < new Date()
    ) {
      throw new ValidationException("Verification token has expired");
    }

    await UserRepository.updateUser(user.id, {
      isEmailVerified: true,
      emailVerificationToken: null,
      emailVerificationExpires: null,
    });

    return { message: "Email verified successfully" };
  },

  async resendVerificationEmail(email: string) {
    const user = await UserRepository.findUserByEmail(email);

    if (!user) {
      throw new ValidationException("User not found");
    }

    if (user.isEmailVerified) {
      throw new ValidationException("Email is already verified");
    }

    // Generate new verification token
    const verificationToken = generateVerificationToken();
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await UserRepository.updateUser(user.id, {
      emailVerificationToken: verificationToken,
      emailVerificationExpires: verificationExpires,
    });

    // Send verification email via job queue
    await JobService.addEmailVerificationJob(
      user.email,
      user.name,
      verificationToken
    );

    return { message: "Verification email sent successfully" };
  },
};
