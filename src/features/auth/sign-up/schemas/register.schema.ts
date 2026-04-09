import { z } from 'zod';

export const accountSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres').max(300),
  email: z.string().email('Email inválido'),
  password: z
    .string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(/\d/, 'Senha deve conter pelo menos um número')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Senha deve conter pelo menos um símbolo'),
});

export const personalInfoSchema = z.object({
  height: z
    .number({ message: 'Altura é obrigatória' })
    .min(100, 'Altura mínima: 100 cm')
    .max(250, 'Altura máxima: 250 cm'),
  weight: z
    .number({ message: 'Peso é obrigatório' })
    .min(30, 'Peso mínimo: 30 kg')
    .max(300, 'Peso máximo: 300 kg'),
  age: z
    .number({ message: 'Idade é obrigatória' })
    .min(13, 'Idade mínima: 13 anos')
    .max(100, 'Idade máxima: 100 anos'),
});

export const goalsSchema = z.object({
  goalDistanceKm: z
    .number({ message: 'Meta de distância é obrigatória' })
    .min(1, 'Distância mínima: 1 km')
    .max(100, 'Distância máxima: 100 km'),
  daysPerWeek: z
    .number({ message: 'Dias por semana é obrigatório' })
    .min(1, 'Mínimo: 1 dia')
    .max(7, 'Máximo: 7 dias'),
});

export type AccountFormData = z.infer<typeof accountSchema>;
export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
export type GoalsFormData = z.infer<typeof goalsSchema>;

export const nameSchema = z.object({
  name: z.string().min(10, 'Nome deve ter pelo menos 10 caracteres').max(300),
});

export const emailSchema = z.object({
  email: z.string().email('Email inválido'),
});

export const passwordSchema = z.object({
  password: z
    .string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(/\d/, 'Senha deve conter pelo menos um número')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Senha deve conter pelo menos um símbolo'),
});

export type NameFormData = z.infer<typeof nameSchema>;
export type EmailFormData = z.infer<typeof emailSchema>;
export type PasswordFormData = z.infer<typeof passwordSchema>;
