export type AccountFormData = {
  password: string;
  email: string;
  name: string;
};

export type BodyMetricsFormData = {
  weightKg: string;
  heightCm: string;
  age: string;
};

export type GoalsStepFormData = {
  goalDistanceKm: string;
  daysPerWeek: string;
};

export type OnboardingFormData = {
  bodyMetrics: BodyMetricsFormData;
  account: AccountFormData;
  goals: GoalsStepFormData;
};
