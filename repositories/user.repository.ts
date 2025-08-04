import { CreateUserDto } from "@/types/user.type";
import prisma from "@/libs/prisma";
import bcrypt from "bcrypt";

const UserRepository = {
  async createUser(
    data: CreateUserDto & {
      emailVerificationToken?: string;
      emailVerificationExpires?: Date;
    }
  ) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
        emailVerificationToken: data.emailVerificationToken,
        emailVerificationExpires: data.emailVerificationExpires,
      },
    });
  },

  async findUserWithPasswordByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        isEmailVerified: true,
      },
    });
  },

  async findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  async findUserById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  async findUserByVerificationToken(token: string) {
    return prisma.user.findFirst({
      where: { emailVerificationToken: token },
    });
  },

  async updateUser(
    id: string,
    data: Partial<{
      name: string;
      email: string;
      password: string;
      isEmailVerified: boolean;
      emailVerificationToken: string | null;
      emailVerificationExpires: Date | null;
    }>
  ) {
    return prisma.user.update({
      where: { id },
      data,
    });
  },
};

export default UserRepository;
