import { CreateUserDto } from "@/types/user.type";
import prisma from "@/libs/prisma";
import bcrypt from "bcrypt";

const UserRepository = {
  async createUser(data: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return prisma.user.create({ data: { ...data, password: hashedPassword } });
  },

  async findUserWithPasswordByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      select: { password: true },
    });
  },

  async findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  async findUserById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },
};

export default UserRepository;
