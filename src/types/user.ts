export type UserProfile = {
  id: string;
  name: string;
  email: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  goalDistanceKm: number | null;
  daysPerWeek: number | null;
  createdAt: number;
};

export type SignupData = {
  name: string;
  email: string;
  password: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  goalDistanceKm: number | null;
  daysPerWeek: number | null;
};
