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
        emailVerifiedAt: true,
      },
    });
  },

  async findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  async findUserById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  async updateUser(
    id: string,
    data: Partial<{
      name: string;
      email: string;
      password: string;
      emailVerifiedAt: Date;
    }>
  ) {
    return prisma.user.update({
      where: { id },
      data,
    });
  },
};

export default UserRepository;
