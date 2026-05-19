type Requirements = {
  minLength: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
};

type PasswordStrengthResult = {
  requirementsLabels: { label: string; isValid: boolean }[];
  label: "Fraca" | "Razoável" | "Forte" | "Muito Forte";
  requirements: Requirements;
  score: number;
  color: string;
};

const STRENGTH_CONFIG = {
  weak: { score: 25, label: "Fraca" as const, color: "#EF4444" },
  fair: { score: 50, label: "Razoável" as const, color: "#F59E0B" },
  strong: { score: 80, label: "Forte" as const, color: "#22C55E" },
  veryStrong: { score: 100, label: "Muito Forte" as const, color: "#22C55E" },
} as const;

export function usePasswordStrength(password: string): PasswordStrengthResult {
  const requirements = {
    minLength: password.length >= 8,
    hasNumber: /\d/.test(password),
    hasSymbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
  };

  const calculateScore = (): number => {
    let score = 0;

    if (requirements.minLength) score += 20;
    if (requirements.hasNumber) score += 20;
    if (requirements.hasSymbol) score += 20;
    if (requirements.hasUppercase) score += 20;
    if (requirements.hasLowercase) score += 20;

    return score;
  };

  const getStrength = (score: number) => {
    if (score <= 25) return STRENGTH_CONFIG.weak;
    if (score <= 50) return STRENGTH_CONFIG.fair;
    if (score <= 80) return STRENGTH_CONFIG.strong;
    return STRENGTH_CONFIG.veryStrong;
  };

  const score = calculateScore();
  const strength = getStrength(score);

  const requirementsLabels = [
    {
      label: "No mínimo 8 caracteres",
      isValid: requirements.minLength,
    },
    {
      label: "Uma letra maiúscula",
      isValid: requirements.hasUppercase,
    },
    {
      label: "Uma letra minúscula",
      isValid: requirements.hasLowercase,
    },
    { label: "Um número", isValid: requirements.hasNumber },
    { label: "Um símbolo", isValid: requirements.hasSymbol },
  ];

  return {
    score,
    requirements,
    requirementsLabels,
    label: strength.label,
    color: strength.color,
  };
}
