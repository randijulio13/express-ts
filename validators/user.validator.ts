import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email({ message: "Format email tidak valid" })
    .min(1, { message: "Email tidak boleh kosong" }),
  password: z
    .string({ message: "Password wajib diisi" })
    .min(1, { message: "Password tidak boleh kosong" }),
});

export const registerSchema = z.object({
  name: z
    .string({ message: "Nama wajib diisi" })
    .min(1, { message: "Nama tidak boleh kosong" }),
  email: z
    .string({ message: "Email wajib diisi" })
    .min(1, { message: "Email tidak boleh kosong" }),
  password: z
    .string({ message: "Password wajib diisi" })
    .min(1, { message: "Password tidak boleh kosong" }),
});

export type LoginRequest = z.infer<typeof loginSchema>;
