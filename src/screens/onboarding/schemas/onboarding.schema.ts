import { z } from "zod";

type NumberFieldProps = {
  requiredMsg: string;
  min?: number;
  max?: number;
  minMsg?: string;
  maxMsg?: string;
};

const numberField = ({
  requiredMsg,
  min,
  max,
  minMsg,
  maxMsg,
}: NumberFieldProps) => {
  return z
    .string()
    .min(1, requiredMsg)
    .refine((val) => !Number.isNaN(Number(val)), {
      message: requiredMsg,
    })
    .refine((val) => (min !== undefined ? Number(val) >= min : true), {
      message: minMsg,
    })
    .refine((val) => (max !== undefined ? Number(val) <= max : true), {
      message: maxMsg,
    });
};

export const accountSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres").max(300),

  email: z.string().email("Email inválido"),

  password: z
    .string()
    .min(8, "Senha deve ter pelo menos 8 caracteres")
    .regex(/\d/, "Senha deve conter pelo menos um número")
    .regex(/[A-Z]/, "Senha deve conter pelo menos uma letra maiúscula")
    .regex(/[^A-Za-z0-9]/, "Senha deve conter pelo menos um símbolo"),
});

export const bodyMetricsSchema = z.object({
  heightCm: numberField({
    requiredMsg: "Altura é obrigatória",
    min: 100,
    minMsg: "Altura mínima: 100 cm",
    max: 300,
    maxMsg: "Altura máxima: 300 cm",
  }),

  weightKg: numberField({
    requiredMsg: "Peso é obrigatório",
    min: 30,
    minMsg: "Peso mínimo: 30 kg",
    max: 500,
    maxMsg: "Peso máximo: 500 kg",
  }),

  age: numberField({
    requiredMsg: "Idade é obrigatória",
    min: 1,
    minMsg: "Idade mínima: 1 ano",
    max: 150,
    maxMsg: "Idade máxima: 150 anos",
  }),
});

export const goalsSchema = z.object({
  goalDistanceKm: numberField({
    requiredMsg: "Meta de distância é obrigatória",
    min: 1,
    minMsg: "Mínimo: 1 km",
    max: 999,
    maxMsg: "Máximo: 999 km",
  }),

  daysPerWeek: numberField({
    requiredMsg: "Dias por semana é obrigatório",
    min: 1,
    minMsg: "Mínimo: 1 dia",
    max: 7,
    maxMsg: "Máximo: 7 dias",
  }),
});

export const fullOnboardingSchema = z.object({
  ...accountSchema.shape,
  ...bodyMetricsSchema.shape,
  ...goalsSchema.shape,
});

export type FormInput = z.input<typeof fullOnboardingSchema>;
export type FormOutput = z.output<typeof fullOnboardingSchema>;
