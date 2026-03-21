import { SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";

import { useOnboardingStore } from "@/features/onboarding/store/onboarding.store";
import { Stepper } from "@/features/onboarding/components/Stepper";
import { Button } from "@/components/Button";

import UnlockArchievementStep from "./screens/UnlockArchievementStep";
import { OnboardingHeader } from "./components/OnboardingHeader";
import ImproveStep from "./screens/ImproveStep";
import TrackStep from "./screens/TrackStep";

export default function OnboardingScreen() {
  const currentStep = useOnboardingStore((s) => s.currentStep);
  const previousStep = useOnboardingStore((s) => s.previousStep);
  const nextStep = useOnboardingStore((s) => s.nextStep);

  const steps = [TrackStep, ImproveStep, UnlockArchievementStep];
  const CurrentStep = steps[currentStep];

  return (
    <SafeAreaView className="flex-1 px-12">
      <OnboardingHeader />

      <View className="flex-1 items-center justify-start pt-8 relative">
        <CurrentStep />
        <View className="absolute bottom-32">
          <Stepper steps={steps.length} currentStep={currentStep} />
        </View>
      </View>

      <View className="w-full gap-4 pb-14">
        <Button title="Próximo" variant="primary" onPress={nextStep} />
        <Button title="Pular" variant="secondary" onPress={previousStep} />
      </View>
    </SafeAreaView>
  );
}
