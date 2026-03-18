import { SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";

import { useOnboardingStore } from "@/features/onboarding/store/onboarding.store";
import { Button } from "@/components/Button";

import UnlockArchievementStep from "./screens/UnlockArchievementStep";
import { OnboardingHeader } from "./components/OnboardingHeader";
import ImproveStep from "./screens/ImproveStep";
import TrackStep from "./screens/TrackStep";

export default function OnboardingScreen() {
  const currentStep = useOnboardingStore((s) => s.currentStep);
  const nextStep = useOnboardingStore((s) => s.nextStep);

  const steps = [TrackStep, ImproveStep, UnlockArchievementStep];
  const CurrentStep = steps[currentStep];

  return (
    <SafeAreaView className="flex-1 px-12">
      <OnboardingHeader />

      <View className="flex-1 items-center justify-center">
        <CurrentStep />
      </View>

      <View className="w-full gap-4 pb-20">
        <Button title="Próximo" variant="primary" onPress={nextStep} />
        <Button title="Pular" variant="secondary" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}
