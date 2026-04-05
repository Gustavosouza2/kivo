import { create } from "zustand";

type OnboardingStepProps = {
  hasSeenOnboarding: boolean;
  previousStep: () => void;
  nextStep: () => void;
  currentStep: number;
  steps: number;
};

export const useOnboardingStore = create<OnboardingStepProps>((set, get) => ({
  currentStep: 0,
  steps: 3,
  data: {},
  nextStep: () => {
    const { currentStep, steps } = get();

    if (currentStep < steps - 1) {
      set({ currentStep: currentStep + 1 });
    }
  },

  previousStep: () => {
    const { currentStep } = get();

    if (currentStep > 0) {
      set({ currentStep: currentStep - 1 });
    }
  },

  hasSeenOnboarding: true,
}));
