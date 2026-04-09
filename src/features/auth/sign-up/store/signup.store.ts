import { create } from 'zustand';

type SignupStep = 'account' | 'personal' | 'goals';

type SignupData = {
  name: string;
  email: string;
  password: string;
  height: number | null;
  weight: number | null;
  age: number | null;
  goalDistanceKm: number | null;
  daysPerWeek: number | null;
};

type SignupStore = {
  data: SignupData;
  reset: () => void;
  nextStep: () => void;
  isStepValid: boolean;
  currentStep: SignupStep;
  previousStep: () => void;
  setStep: (step: SignupStep) => void;
  setStepValidity: (isValid: boolean) => void;
  updateData: (data: Partial<SignupData>) => void;
};

const STEPS: SignupStep[] = ['account', 'personal', 'goals'];

const INITIAL_DATA: SignupData = {
  name: '',
  email: '',
  password: '',
  height: null,
  weight: null,
  age: null,
  goalDistanceKm: null,
  daysPerWeek: null,
};

export const useSignupStore = create<SignupStore>((set, get) => ({
  currentStep: 'account',
  data: INITIAL_DATA,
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
