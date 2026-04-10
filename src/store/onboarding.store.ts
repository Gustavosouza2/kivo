import { create } from 'zustand';

type OnboardingStep = 'account' | 'bodyMetrics' | 'goals';

type SignupStore = {
  data: {
    name: string;
    email: string;
    password: string;
    age: number | null;
    heightCm: number | null;
    weightKg: number | null;
    goalDistanceKm: number | null;
    daysPerWeek: number | null;
  };
  currentStep: OnboardingStep;
  isStepValid: boolean;
  reset: () => void;
  nextStep: () => void;
  previousStep: () => void;
  setStep: (step: OnboardingStep) => void;
  setStepValidity: (isValid: boolean) => void;
  updateData: (data: Partial<SignupStore['data']>) => void;
};

const STEPS: OnboardingStep[] = ['account', 'bodyMetrics', 'goals'];

const INITIAL_DATA = {
  name: '',
  email: '',
  password: '',
  age: null,
  heightCm: null,
  weightKg: null,
  goalDistanceKm: null,
  daysPerWeek: null,
};

export const useOnboardingStore = create<SignupStore>((set, get) => ({
  data: INITIAL_DATA,
  currentStep: 'account',
  isStepValid: false,

  setStep: (step) => set({ currentStep: step }),

  nextStep: () => {
    const { currentStep, isStepValid } = get();
    if (!isStepValid) return;
    const currentIndex = STEPS.indexOf(currentStep);
    if (currentIndex < STEPS.length - 1) {
      set({ currentStep: STEPS[currentIndex + 1], isStepValid: false });
    }
  },

  previousStep: () => {
    const { currentStep } = get();
    const currentIndex = STEPS.indexOf(currentStep);
    if (currentIndex > 0) {
      set({ currentStep: STEPS[currentIndex - 1], isStepValid: false });
    }
  },

  updateData: (newData) =>
    set((state) => ({
      data: { ...state.data, ...newData },
    })),

  setStepValidity: (isValid) => set({ isStepValid: isValid }),

  reset: () =>
    set({
      currentStep: 'account',
      data: INITIAL_DATA,
      isStepValid: false,
    }),
}));
