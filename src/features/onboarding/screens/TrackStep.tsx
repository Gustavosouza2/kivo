import { Play } from "lucide-react-native";
import { View } from "react-native";

import { useOnboardingStore } from "@/features/onboarding/store/onboarding.store";
import { FeatureSlide } from "@/features/onboarding/components/FeatureSlide";

export default function TrackStep() {
  const { currentStep, steps } = useOnboardingStore();

  return (
    <View className="flex-1 items-center justify-center">
      <FeatureSlide
        icon={Play}
        step={steps}
        currentStep={currentStep}
        title="Acompanhe cada passo"
        description="Registe as suas corridas com precisão. Acompanhe a distância e o tempo em tempo real"
      />
    </View>
  );
}
