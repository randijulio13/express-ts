import UserRepository from "@/repositories/user.repository";
import ValidationException from "@/exception/ValidationException";
import { CreateUserDto } from "@/types/user.type";
import { generateToken } from "@/utils/jwt";
import { deleteCache, setCache } from "@/utils/redis";
import bcrypt from "bcrypt";

export const AuthService = {
  async register(data: CreateUserDto) {
    const existingUser = await UserRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new ValidationException("User already exists");
    }

    const user = await UserRepository.createUser(data);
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
    const token = generateToken({ email });

    await setCache(`token:${email}`, token, 60 * 60 * 24);
    return {
      token,
    };
  },

  async logout(email: string) {
    await deleteCache(`token:${email}`);
  },
};
