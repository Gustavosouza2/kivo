import { z } from 'zod';

export const accountSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres').max(300),
  email: z.string().email('Email inválido'),
  password: z
    .string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(/\d/, 'Senha deve conter pelo menos um número')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[^A-Za-z0-9]/, 'Senha deve conter pelo menos um símbolo'),
});

export const bodyMetricsSchema = z.object({
  heightCm: z.coerce
    .number({ message: 'Altura é obrigatória' })
    .min(100, 'Altura mínima: 100 cm')
    .max(250, 'Altura máxima: 250 cm'),

  weightKg: z.coerce
    .number({ message: 'Peso é obrigatório' })
    .min(30, 'Peso mínimo: 30 kg')
    .max(300, 'Peso máximo: 300 kg'),

  age: z.coerce
    .number({ message: 'Idade é obrigatória' })
    .min(13, 'Idade mínima: 13 anos')
    .max(100, 'Idade máxima: 100 anos'),
});

export const goalsSchema = z.object({
  goalDistanceKm: z.coerce
    .number({ message: 'Meta de distância é obrigatória' })
    .min(1, 'Distância mínima: 1 km')
    .max(100, 'Distância máxima: 100 km'),

  daysPerWeek: z.coerce
    .number({ message: 'Dias por semana é obrigatório' })
    .min(1, 'Mínimo: 1 dia')
    .max(7, 'Máximo: 7 dias'),
});

export type AccountFormData = z.infer<typeof accountSchema>;
export type BodyMetricsFormData = z.infer<typeof bodyMetricsSchema>;
export type GoalsFormData = z.infer<typeof goalsSchema>;
