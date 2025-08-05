import { JobService } from "@/services/job.service";
import { generateVerificationToken } from "@/utils/token";

const users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com" },
];

interface User {
  id: number;
  name: string;
  email: string;
}

export const UserService = {
  async getAllUsers(): Promise<User[]> {
    // Simulate async operation
    return new Promise((resolve) => {
      setTimeout(() => resolve(users), 100);
    });
  },

  async getUserById(id: number): Promise<User | null> {
    const user = users.find((u) => u.id === id);
    return new Promise((resolve) => {
      setTimeout(() => resolve(user || null), 100);
    });
  },

  async createUser(userData: Omit<User, "id">): Promise<User> {
    const newUser: User = {
      id: users.length + 1,
      ...userData,
    };

    users.push(newUser);

    return new Promise((resolve) => {
      setTimeout(() => resolve(newUser), 100);
    });
  },

  async requestPasswordReset(email: string): Promise<{ message: string }> {
    const user = users.find((u) => u.email === email);

    if (!user) {
      throw new Error("User not found");
    }

    // Generate reset token
    const resetToken = generateVerificationToken();

    // Add password reset job to queue
    await JobService.addPasswordResetJob(user.email, user.name, resetToken);

    return { message: "Password reset email sent successfully" };
  },
};
