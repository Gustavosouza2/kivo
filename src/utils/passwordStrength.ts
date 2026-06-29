import { themeColors } from '@/theme';

type Requirements = {
  minLength: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
};

type PasswordStrengthResult = {
  requirementsLabels: { label: string; isValid: boolean }[];
  label: 'Fraca' | 'Razoável' | 'Forte' | 'Muito forte';
  requirements: Requirements;
  score: number;
  color: string;
};

const STRENGTH_CONFIG = {
  weak: { score: 25, label: 'Fraca' as const, color: 'rgba(255, 0, 0, 0.86)' },
  fair: { score: 50, label: 'Razoável' as const, color: themeColors.warning },
  strong: { score: 80, label: 'Forte' as const, color: themeColors.success },
  veryStrong: { score: 100, label: 'Muito forte' as const, color: themeColors.primary },
} as const;

function getStrength(score: number) {
  if (score <= 25) return STRENGTH_CONFIG.weak;
  if (score <= 50) return STRENGTH_CONFIG.fair;
  if (score <= 80) return STRENGTH_CONFIG.strong;

  return STRENGTH_CONFIG.veryStrong;
}

export function getPasswordStrength(password: string): PasswordStrengthResult {
  const requirements = {
    minLength: password.length >= 8,
    hasNumber: /\d/.test(password),
    hasSymbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
  };

  const score =
    [
      requirements.minLength,
      requirements.hasNumber,
      requirements.hasSymbol,
      requirements.hasUppercase,
      requirements.hasLowercase,
    ].filter(Boolean).length * STRENGTH_CONFIG.weak.score;
  const strength = getStrength(score);

  return {
    score,
    requirements,
    requirementsLabels: [
      {
        label: 'No mínimo 8 caracteres',
        isValid: requirements.minLength,
      },
      {
        label: 'Uma letra maiúscula',
        isValid: requirements.hasUppercase,
      },
      {
        label: 'Uma letra minúscula',
        isValid: requirements.hasLowercase,
      },
      { label: 'Um número', isValid: requirements.hasNumber },
      { label: 'Um símbolo', isValid: requirements.hasSymbol },
    ],
    label: strength.label,
    color: strength.color,
  };
}
