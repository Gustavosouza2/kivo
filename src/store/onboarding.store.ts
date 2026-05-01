import { create } from "zustand";

type OnboardingStep = "account" | "bodyMetrics" | "goals";

type SignupStore = {
  data: {
    name: string;
    email: string;
    age: string;
    heightCm: string;
    weightKg: string;
    password: string;
    daysPerWeek: string;
    goalDistanceKm: string;
  };
  currentStep: OnboardingStep;
  reset: () => void;
  nextStep: () => void;
  previousStep: () => void;
  setStep: (step: OnboardingStep) => void;
  updateData: (data: Partial<SignupStore["data"]>) => void;
};

const STEPS: OnboardingStep[] = ["account", "bodyMetrics", "goals"];

const INITIAL_DATA = {
  name: "",
  email: "",
  password: "",
  age: "",
  heightCm: "",
  weightKg: "",
  goalDistanceKm: "",
  daysPerWeek: "",
};

export const useOnboardingStore = create<SignupStore>((set, get) => ({
  data: INITIAL_DATA,
  currentStep: "account",

  setStep: (step) => set({ currentStep: step }),

  nextStep: () => {
    const { currentStep } = get();
    const currentIndex = STEPS.indexOf(currentStep);
    if (currentIndex < STEPS.length - 1) {
      set({ currentStep: STEPS[currentIndex + 1] });
    }
  },

  previousStep: () => {
    const { currentStep } = get();
    const currentIndex = STEPS.indexOf(currentStep);
    if (currentIndex > 0) {
      set({ currentStep: STEPS[currentIndex - 1] });
    }
  },

  updateData: (newData) =>
    set((state) => {
      let hasChanges = false;

      for (const [key, value] of Object.entries(newData) as Array<
        [
          keyof SignupStore["data"],
          SignupStore["data"][keyof SignupStore["data"]],
        ]
      >) {
        if (state.data[key] !== value) {
          hasChanges = true;
          break;
        }
      }

      if (!hasChanges) return state;

      return {
        data: { ...state.data, ...newData },
      };
    }),

  reset: () =>
    set({
      currentStep: "account",
      data: INITIAL_DATA,
    }),
}));
