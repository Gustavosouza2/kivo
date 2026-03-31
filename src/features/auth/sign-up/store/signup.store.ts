import { create } from "zustand";

type SignupStep = "name" | "email" | "password";

type SignupData = {
  name: string;
  email: string;
  password: string;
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

const STEPS: SignupStep[] = ["name", "email", "password"];

const INITIAL_DATA: SignupData = {
  name: "",
  email: "",
  password: "",
};

export const useSignupStore = create<SignupStore>((set, get) => ({
  currentStep: "name",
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
      currentStep: "name",
      data: INITIAL_DATA,
      isStepValid: false,
    }),
}));
