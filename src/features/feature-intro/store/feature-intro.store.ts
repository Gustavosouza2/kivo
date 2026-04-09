import { create } from 'zustand';

type FeatureIntroStepProps = {
  hasSeenFeatureIntro: boolean;
  previousStep: () => void;
  nextStep: () => void;
  currentStep: number;
  steps: number;
};

export const useFeatureIntroStore = create<FeatureIntroStepProps>((set, get) => ({
  currentStep: 0,
  steps: 3,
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

  hasSeenFeatureIntro: true,
}));
