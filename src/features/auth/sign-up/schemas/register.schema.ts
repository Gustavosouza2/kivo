import { z } from "zod";

export const nameSchema = z.object({
  name: z.string().min(10, "Nome deve ter pelo menos 10 caracteres").max(300),
});

export const emailSchema = z.object({
  email: z.string().email("Email inválido"),
});

export const passwordSchema = z.object({
  password: z
    .string()
    .min(8, "Senha deve ter pelo menos 8 caracteres")
    .regex(/\d/, "Senha deve conter pelo menos um número")
    .regex(/[A-Z]/, "Senha deve conter pelo menos uma letra maiúscula")
    .regex(/[!@#$%^&*(),.?":{}|<>]/, "Senha deve conter pelo menos um símbolo"),
});

export type NameFormData = z.infer<typeof nameSchema>;
export type EmailFormData = z.infer<typeof emailSchema>;
export type PasswordFormData = z.infer<typeof passwordSchema>;
